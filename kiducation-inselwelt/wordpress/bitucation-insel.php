<?php
/**
 * Plugin Name: BitUcation Insel
 * Plugin URI: https://bitucation.com/insel/
 * Description: Zeigt das Spiel „Die Insel ohne Geld“ unter /insel/. Die Kachel dazu fügst du mit dem Shortcode [insel_kachel] ein.
 * Version: {{VERSION}}
 * Requires at least: 5.5
 * Requires PHP: 7.2
 * Author: BitUcation
 * Author URI: https://bitucation.com/
 *
 * Aufbau: spiel/index.html ist das ganze Spiel, stimmen/ enthält die gesprochenen Sätze, kachel.html die Kachel.
 * Das Plugin speichert nichts in der Datenbank und lädt nichts von fremden Adressen. Gebaut mit bauen_welt.py.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/* Unter dieser Adresse läuft das Spiel. Wer eine andere will, trägt in die wp-config.php ein: define( 'BITU_INSEL_PFAD', 'spiel' ); */
if ( ! defined( 'BITU_INSEL_PFAD' ) ) {
	define( 'BITU_INSEL_PFAD', 'insel' );
}
define( 'BITU_INSEL_VERSION', '{{VERSION}}' );

function bitu_insel_adresse() {
	return home_url( '/' . BITU_INSEL_PFAD . '/' );
}

/* So früh wie möglich, bevor Theme, Elementor und Zwischenspeicher loslegen */
add_action( 'plugins_loaded', 'bitu_insel_ausliefern', -1000 );
function bitu_insel_ausliefern() {
	if ( is_admin() || empty( $_SERVER['REQUEST_URI'] ) || ( defined( 'WP_CLI' ) && WP_CLI ) ) {
		return;
	}
	$pfad  = trim( (string) wp_parse_url( wp_unslash( $_SERVER['REQUEST_URI'] ), PHP_URL_PATH ), '/' );
	$basis = trim( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ), '/' );
	if ( '' !== $basis ) {
		if ( 0 !== strpos( $pfad . '/', $basis . '/' ) ) {
			return;
		}
		$pfad = trim( (string) substr( $pfad, strlen( $basis ) ), '/' );
	}
	if ( BITU_INSEL_PFAD === $pfad ) {
		$ende = (string) wp_parse_url( wp_unslash( $_SERVER['REQUEST_URI'] ), PHP_URL_PATH );
		if ( '/' !== substr( $ende, -1 ) ) { /* ohne Schrägstrich fände das Spiel seine Stimmen nicht */
			wp_safe_redirect( bitu_insel_adresse(), 301 );
			exit;
		}
		bitu_insel_spiel();
	}
	if ( BITU_INSEL_PFAD . '/index.html' === $pfad ) {
		wp_safe_redirect( bitu_insel_adresse(), 301 );
		exit;
	}
	/* Die Tondateien liefert der Webserver selbst aus, das ist schneller */
	if ( preg_match( '#^' . preg_quote( BITU_INSEL_PFAD, '#' ) . '/stimmen/([a-z0-9_-]+\.(?:json|bin))$#', $pfad, $t ) && is_file( __DIR__ . '/stimmen/' . $t[1] ) ) {
		header( 'Cache-Control: public, max-age=86400' );
		wp_safe_redirect( plugins_url( 'stimmen/' . $t[1], __FILE__ ) . '?v=' . BITU_INSEL_VERSION, 302 );
		exit;
	}
}

function bitu_insel_spiel() {
	$datei = __DIR__ . '/spiel/index.html';
	if ( ! is_readable( $datei ) ) {
		return; /* dann zeigt WordPress seine übliche Seite „nicht gefunden“ */
	}
	while ( ob_get_level() ) {
		ob_end_clean();
	}
	$marke = '"' . md5( BITU_INSEL_VERSION . filemtime( $datei ) . filesize( $datei ) ) . '"';
	status_header( 200 );
	header( 'Content-Type: text/html; charset=utf-8' );
	header( 'Cache-Control: public, max-age=600' );
	header( 'ETag: ' . $marke );
	header( 'Vary: Accept-Encoding' );
	header_remove( 'Pragma' );
	header_remove( 'Expires' );
	$kennt = isset( $_SERVER['HTTP_IF_NONE_MATCH'] ) ? trim( str_replace( 'W/', '', wp_unslash( $_SERVER['HTTP_IF_NONE_MATCH'] ) ) ) : '';
	if ( str_replace( '-gzip', '', $kennt ) === $marke ) {
		status_header( 304 );
		exit;
	}
	$text = file_get_contents( $datei );
	/* Gepackt ist die Seite nur ein Drittel so groß. Ist das schon am Server eingestellt, macht der es */
	$packt = isset( $_SERVER['HTTP_ACCEPT_ENCODING'] ) && false !== strpos( $_SERVER['HTTP_ACCEPT_ENCODING'], 'gzip' );
	if ( $packt && function_exists( 'gzencode' ) && ! ini_get( 'zlib.output_compression' ) && ! headers_sent() ) {
		$text = gzencode( $text, 6 );
		header( 'Content-Encoding: gzip' );
		header( 'Content-Length: ' . strlen( $text ) );
	}
	if ( ! isset( $_SERVER['REQUEST_METHOD'] ) || 'HEAD' !== $_SERVER['REQUEST_METHOD'] ) {
		echo $text; // phpcs:ignore WordPress.Security.EscapeOutput -- eigene fertige Seite
	}
	exit;
}

/* Die Kachel für die Tools-Seite: [insel_kachel] */
add_shortcode( 'insel_kachel', 'bitu_insel_kachel' );
function bitu_insel_kachel() {
	$datei = __DIR__ . '/kachel.html';
	return is_readable( $datei ) ? str_replace( 'href="/insel/"', 'href="' . esc_url( bitu_insel_adresse() ) . '"', file_get_contents( $datei ) ) : '';
}

/* ---------- Hinweise im Admin-Bereich ---------- */
register_activation_hook( __FILE__, 'bitu_insel_an' );
function bitu_insel_an() {
	set_transient( 'bitu_insel_neu', 1, HOUR_IN_SECONDS );
}

add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'bitu_insel_verweise' );
function bitu_insel_verweise( $l ) {
	array_unshift( $l, '<a href="' . esc_url( bitu_insel_adresse() ) . '" target="_blank" rel="noopener noreferrer">Spiel öffnen</a>' );
	return $l;
}

add_action( 'admin_notices', 'bitu_insel_hinweis' );
function bitu_insel_hinweis() {
	if ( ! current_user_can( 'activate_plugins' ) ) {
		return;
	}
	$seite = get_current_screen();
	if ( ! $seite || 'plugins' !== $seite->id ) {
		return;
	}
	$problem = '';
	if ( '' === (string) get_option( 'permalink_structure' ) ) {
		$problem = 'Unter „Einstellungen → Permalinks“ ist „Einfach“ gewählt. Damit das Spiel erreichbar ist, wähle dort „Beitragsname“.';
	} elseif ( is_dir( ABSPATH . BITU_INSEL_PFAD ) ) {
		$problem = 'Auf dem Server gibt es schon einen Ordner „' . BITU_INSEL_PFAD . '“. Besucher sehen dessen Inhalt und nicht das Spiel. Lösche oder benenne ihn um.';
	} elseif ( get_page_by_path( BITU_INSEL_PFAD ) ) {
		$problem = 'Es gibt schon eine Seite mit der Adresse „/' . BITU_INSEL_PFAD . '/“. Besucher sehen dort jetzt das Spiel und nicht mehr diese Seite.';
	}
	if ( $problem ) {
		echo '<div class="notice notice-warning"><p><strong>BitUcation Insel:</strong> ' . esc_html( $problem ) . '</p></div>';
	}
	if ( get_transient( 'bitu_insel_neu' ) ) {
		delete_transient( 'bitu_insel_neu' );
		echo '<div class="notice notice-success is-dismissible"><p><strong>Das Spiel läuft jetzt unter <a href="' . esc_url( bitu_insel_adresse() ) . '" target="_blank" rel="noopener noreferrer">' . esc_html( bitu_insel_adresse() ) . '</a>.</strong> Die Kachel fügst du mit dem Shortcode <code>[insel_kachel]</code> ein, zum Beispiel in Elementor mit dem Widget „Shortcode“.</p></div>';
	}
}
