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
 * Aufbau: spiel/index.html ist das ganze Spiel, kachel.html die Kachel, stimmen.json die Liste der Tondateien zum Vorlesen.
 * Die Tondateien sind zu groß für viele Upload-Grenzen. Darum holt sie der Server erst, wenn ein Admin auf den Knopf drückt.
 * Sie landen im Ordner uploads/bitucation-insel und bleiben bei Updates liegen. Besucher laden alles nur von dieser Webseite.
 * Gebaut mit bauen_welt.py, siehe UEBERGABE.md.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/* Unter dieser Adresse läuft das Spiel. Wer eine andere will, trägt in die wp-config.php ein: define( 'BITU_INSEL_PFAD', 'spiel' ); */
if ( ! defined( 'BITU_INSEL_PFAD' ) ) {
	define( 'BITU_INSEL_PFAD', 'insel' );
}
define( 'BITU_INSEL_VERSION', '{{VERSION}}' );
/* Von hier holt der Server die Tondateien, ein Archiv mit fester Nummer. Jede Datei wird mit ihrer Prüfsumme verglichen */
if ( ! defined( 'BITU_INSEL_QUELLE' ) ) {
	define( 'BITU_INSEL_QUELLE', '{{QUELLE}}' );
}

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
		if ( '/' !== substr( $ende, -1 ) ) {
			wp_safe_redirect( bitu_insel_adresse(), 301 );
			exit;
		}
		bitu_insel_spiel();
	}
	if ( BITU_INSEL_PFAD . '/index.html' === $pfad ) {
		wp_safe_redirect( bitu_insel_adresse(), 301 );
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
	$stimmen = bitu_insel_stimmen_orte();
	$stand   = bitu_insel_stimmen_marke();
	$marke   = '"' . md5( BITU_INSEL_VERSION . filemtime( $datei ) . filesize( $datei ) . $stimmen . $stand ) . '"';
	status_header( 200 );
	header( 'Content-Type: text/html; charset=utf-8' );
	header( 'Cache-Control: no-cache' ); /* behalten ja, aber jedes Mal kurz nachfragen. Hat sich nichts geändert, kostet das nur ein paar Byte */
	header( 'ETag: ' . $marke );
	header( 'Vary: Accept-Encoding' );
	header_remove( 'Pragma' );
	header_remove( 'Expires' );
	$kennt = isset( $_SERVER['HTTP_IF_NONE_MATCH'] ) ? trim( str_replace( 'W/', '', wp_unslash( $_SERVER['HTTP_IF_NONE_MATCH'] ) ) ) : '';
	if ( str_replace( '-gzip', '', $kennt ) === $marke ) {
		status_header( 304 );
		exit;
	}
	$text = str_replace( '<html lang="de">', '<html lang="de" data-stimmen="' . esc_attr( $stimmen ) . '" data-stand="' . esc_attr( $stand ) . '">', file_get_contents( $datei ) );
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

/* ---------- Stimmen ---------- */
/* Die Liste aus dem Plugin: ordner => array( name => array( Größe, Prüfsumme ) ) */
function bitu_insel_stimmen_liste() {
	static $liste = null;
	if ( null === $liste ) {
		$datei = __DIR__ . '/stimmen.json';
		$liste = is_readable( $datei ) ? json_decode( file_get_contents( $datei ), true ) : array();
		$liste = is_array( $liste ) ? $liste : array();
	}
	return $liste;
}
function bitu_insel_lager() {
	$u = wp_upload_dir( null, false );
	return array( $u['basedir'] . '/bitucation-insel/', $u['baseurl'] . '/bitucation-insel/' );
}
/* Wo das Spiel seine Stimmen findet, mit Leerzeichen getrennt. Zuerst die selbst geholten, sonst das Zusatz-Plugin mit den Stimmen.
   Die Adressen beginnen mit einem Schrägstrich, damit sie immer zur eigenen Seite gehören */
function bitu_insel_stimmen_orte() {
	list( $pfad, $adresse ) = bitu_insel_lager();
	$orte                   = array();
	foreach ( array( 'stimmen', 'stimmen-ab15' ) as $ordner ) {
		if ( is_file( $pfad . $ordner . '/liste.json' ) ) {
			$orte[] = wp_make_link_relative( $adresse . $ordner . '/' );
		} elseif ( is_file( WP_PLUGIN_DIR . '/bitucation-insel-stimmen/' . $ordner . '/liste.json' ) ) {
			$orte[] = wp_make_link_relative( plugins_url( 'bitucation-insel-stimmen/' . $ordner . '/' ) );
		}
	}
	return $orte ? implode( ' ', $orte ) : '-';
}
/* Ändert sich, sobald andere Stimmen auf dem Server liegen. Damit fragt das Spiel gleich nach der neuen Liste.
   Viele Server lassen den Browser Dateien sonst wochenlang behalten, dann wären nach einem Update noch die alten Stimmen zu hören */
function bitu_insel_stimmen_marke() {
	list( $pfad ) = bitu_insel_lager();
	$marke        = '';
	foreach ( array( $pfad, WP_PLUGIN_DIR . '/bitucation-insel-stimmen/' ) as $wo ) {
		foreach ( array( 'stimmen', 'stimmen-ab15' ) as $ordner ) {
			$datei  = $wo . $ordner . '/liste.json';
			$marke .= is_file( $datei ) ? filemtime( $datei ) . '-' . filesize( $datei ) . ' ' : '- ';
		}
	}
	return substr( md5( $marke ), 0, 10 );
}
/* Was noch fehlt, die Inhaltslisten zuletzt: Erst wenn sie da sind, benutzt das Spiel den Ordner */
function bitu_insel_stimmen_offen() {
	list( $pfad ) = bitu_insel_lager();
	$offen        = array();
	$zuletzt      = array();
	foreach ( bitu_insel_stimmen_liste() as $ordner => $dateien ) {
		foreach ( $dateien as $name => $d ) {
			$da = is_file( $pfad . $ordner . '/' . $name ) && filesize( $pfad . $ordner . '/' . $name ) === (int) $d[0];
			if ( 'liste.json' === $name ) {
				if ( ! $da || hash_file( 'sha256', $pfad . $ordner . '/' . $name ) !== $d[1] ) {
					$zuletzt[] = array( $ordner, $name );
				}
			} elseif ( ! $da ) {
				$offen[] = array( $ordner, $name );
			}
		}
	}
	return array_merge( $offen, $zuletzt );
}
/* Der Knopf im Admin-Bereich ruft das so oft auf, bis nichts mehr fehlt: Zuerst kommt das Archiv von GitHub, mit einer einzigen Anfrage.
   Danach wird es in Häppchen von wenigen Sekunden ausgepackt, damit kein Zeitlimit des Servers zuschlägt */
add_action( 'wp_ajax_bitu_insel_stimme', 'bitu_insel_stimme_holen' );
function bitu_insel_stimme_holen() {
	check_ajax_referer( 'bitu_insel_stimme' );
	if ( ! current_user_can( 'install_plugins' ) ) {
		wp_send_json_error( 'Dafür fehlt dir die Berechtigung.', 403 );
	}
	list( $pfad ) = bitu_insel_lager();
	$archiv       = $pfad . 'archiv-' . substr( md5( BITU_INSEL_QUELLE ), 0, 8 ) . '.zip';
	$offen        = bitu_insel_stimmen_offen();
	$rest         = count( $offen );
	if ( ! $rest ) {
		bitu_insel_stimmen_aufraeumen();
		wp_send_json_success( array( 'offen' => 0 ) );
	}
	if ( ! class_exists( 'ZipArchive' ) ) {
		wp_send_json_error( 'Auf dem Server fehlt die PHP-Erweiterung „zip“.' );
	}
	if ( ! is_file( $archiv ) ) {
		if ( ! wp_mkdir_p( $pfad ) || ! wp_is_writable( $pfad ) ) {
			wp_send_json_error( 'Im Ordner uploads darf nicht geschrieben werden.' );
		}
		if ( function_exists( 'set_time_limit' ) ) {
			@set_time_limit( 300 ); // phpcs:ignore
		}
		$antwort = wp_remote_get( BITU_INSEL_QUELLE, array( 'timeout' => 240, 'stream' => true, 'filename' => $archiv . '.teil' ) );
		if ( is_wp_error( $antwort ) || 200 !== (int) wp_remote_retrieve_response_code( $antwort ) ) {
			wp_delete_file( $archiv . '.teil' );
			wp_send_json_error( 'Der Server konnte die Stimmen nicht holen: ' . ( is_wp_error( $antwort ) ? $antwort->get_error_message() : 'Antwort ' . wp_remote_retrieve_response_code( $antwort ) ) . '.' );
		}
		rename( $archiv . '.teil', $archiv ); // phpcs:ignore
		wp_send_json_success( array( 'offen' => $rest ) );
	}
	$zip = new ZipArchive();
	if ( true !== $zip->open( $archiv ) ) {
		wp_delete_file( $archiv );
		wp_send_json_error( 'Das Archiv ist beschädigt angekommen.' );
	}
	$oben  = strtok( (string) $zip->getNameIndex( 0 ), '/' );
	$liste = bitu_insel_stimmen_liste();
	$ende  = microtime( true ) + 4;
	foreach ( $offen as $o ) {
		list( $ordner, $name ) = $o;
		$soll                  = $liste[ $ordner ][ $name ];
		$daten                 = $zip->getFromName( $oben . '/kiducation-inselwelt/' . $ordner . '/' . $name );
		if ( false === $daten || strlen( $daten ) !== (int) $soll[0] || hash( 'sha256', $daten ) !== $soll[1] ) {
			$zip->close();
			wp_delete_file( $archiv );
			wp_send_json_error( $name . ' ist beschädigt angekommen.' );
		}
		if ( ! wp_mkdir_p( $pfad . $ordner ) || false === file_put_contents( $pfad . $ordner . '/' . $name, $daten, LOCK_EX ) ) {
			$zip->close();
			wp_send_json_error( 'Im Ordner uploads darf nicht geschrieben werden oder der Speicherplatz ist voll.' );
		}
		--$rest;
		if ( microtime( true ) > $ende ) {
			break;
		}
	}
	$zip->close();
	if ( ! $rest ) {
		bitu_insel_stimmen_aufraeumen();
	}
	wp_send_json_success( array( 'offen' => $rest ) );
}
/* Archive weg und alte Pakete, die in der neuen Liste nicht mehr stehen */
function bitu_insel_stimmen_aufraeumen() {
	list( $pfad ) = bitu_insel_lager();
	array_map( 'wp_delete_file', (array) glob( $pfad . 'archiv-*' ) );
	foreach ( bitu_insel_stimmen_liste() as $ordner => $dateien ) {
		foreach ( (array) glob( $pfad . $ordner . '/*.mp3' ) as $alt ) {
			if ( ! isset( $dateien[ basename( $alt ) ] ) ) {
				wp_delete_file( $alt );
			}
		}
	}
}
register_uninstall_hook( __FILE__, 'bitu_insel_weg' );
function bitu_insel_weg() {
	delete_option( 'bitu_insel_version' );
	list( $pfad ) = bitu_insel_lager();
	foreach ( array( 'stimmen', 'stimmen-ab15' ) as $ordner ) {
		foreach ( (array) glob( $pfad . $ordner . '/*.{mp3,json,txt}', GLOB_BRACE ) as $datei ) {
			wp_delete_file( $datei );
		}
		if ( is_dir( $pfad . $ordner ) ) {
			rmdir( $pfad . $ordner );
		}
	}
	array_map( 'wp_delete_file', (array) glob( $pfad . 'archiv-*' ) );
	if ( is_dir( $pfad ) ) {
		rmdir( $pfad );
	}
}

/* ---------- Eigene Seite im Admin-Bereich ----------
   Links im Menü steht „Insel-Spiel“ mit einer Palme. Dort gibt es alles an einem Ort: Spiel öffnen, Stimmen holen, Kachel einfügen */
function bitu_insel_seite_adresse() {
	return admin_url( 'admin.php?page=bitucation-insel' );
}
/* leer: alles da. Sonst: fehlt oder neu. extra: Die Stimmen kommen aus dem Zusatz-Plugin */
function bitu_insel_stimmen_stand() {
	if ( ! bitu_insel_stimmen_liste() ) {
		return '';
	}
	if ( false !== strpos( bitu_insel_stimmen_orte(), '/bitucation-insel-stimmen/' ) ) {
		return 'extra';
	}
	if ( ! bitu_insel_stimmen_offen() ) {
		return '';
	}
	return '-' === bitu_insel_stimmen_orte() ? 'fehlt' : 'neu';
}
function bitu_insel_problem() {
	if ( '' === (string) get_option( 'permalink_structure' ) ) {
		return 'Unter „Einstellungen → Permalinks“ ist „Einfach“ gewählt. Damit das Spiel erreichbar ist, wähle dort „Beitragsname“.';
	}
	if ( is_dir( ABSPATH . BITU_INSEL_PFAD ) ) {
		return 'Auf dem Server gibt es schon einen Ordner „' . BITU_INSEL_PFAD . '“. Besucher sehen dessen Inhalt und nicht das Spiel. Lösche oder benenne ihn um.';
	}
	if ( get_page_by_path( BITU_INSEL_PFAD ) ) {
		return 'Es gibt schon eine Seite mit der Adresse „/' . BITU_INSEL_PFAD . '/“. Besucher sehen dort jetzt das Spiel und nicht mehr diese Seite.';
	}
	return '';
}

add_action( 'admin_menu', 'bitu_insel_menue' );
function bitu_insel_menue() {
	$marke = in_array( bitu_insel_stimmen_stand(), array( 'fehlt', 'neu' ), true ) ? ' <span class="update-plugins count-1"><span class="plugin-count">1</span></span>' : '';
	add_menu_page( 'BitUcation Insel', 'Insel-Spiel' . $marke, 'install_plugins', 'bitucation-insel', 'bitu_insel_seite', 'dashicons-palmtree', 81 );
}

add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'bitu_insel_verweise' );
function bitu_insel_verweise( $l ) {
	$fehlt = in_array( bitu_insel_stimmen_stand(), array( 'fehlt', 'neu' ), true );
	array_unshift( $l, '<a href="' . esc_url( bitu_insel_adresse() ) . '" target="_blank" rel="noopener noreferrer">Spiel öffnen</a>' );
	if ( current_user_can( 'install_plugins' ) ) {
		array_unshift( $l, '<a href="' . esc_url( bitu_insel_seite_adresse() ) . '">' . ( $fehlt ? '<strong>Stimmen holen</strong>' : 'Einstellungen' ) . '</a>' );
	}
	return $l;
}

/* Nach dem Aktivieren und nach einem Update einmal auf die eigene Seite springen, wenn dort etwas zu tun ist */
register_activation_hook( __FILE__, 'bitu_insel_an' );
function bitu_insel_an() {
	set_transient( 'bitu_insel_neu', 1, HOUR_IN_SECONDS );
}
add_action( 'admin_init', 'bitu_insel_springen' );
function bitu_insel_springen() {
	global $pagenow;
	if ( wp_doing_ajax() || is_network_admin() || ! current_user_can( 'install_plugins' ) || ! isset( $_SERVER['REQUEST_METHOD'] ) || 'GET' !== $_SERVER['REQUEST_METHOD'] ) {
		return;
	}
	if ( ! in_array( $pagenow, array( 'plugins.php', 'plugin-install.php', 'index.php' ), true ) || isset( $_GET['activate-multi'] ) || isset( $_GET['action'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		return;
	}
	$frisch = get_transient( 'bitu_insel_neu' );
	$update = BITU_INSEL_VERSION !== get_option( 'bitu_insel_version' );
	if ( ! $frisch && ! $update ) {
		return;
	}
	delete_transient( 'bitu_insel_neu' );
	update_option( 'bitu_insel_version', BITU_INSEL_VERSION, false );
	if ( $frisch || in_array( bitu_insel_stimmen_stand(), array( 'fehlt', 'neu' ), true ) ) {
		wp_safe_redirect( bitu_insel_seite_adresse() );
		exit;
	}
}

/* Kurzer Hinweis auf der Startseite des Admin-Bereichs und in der Plugin-Liste. Manche Webseiten blenden solche Hinweise aus, darum gibt es die eigene Seite */
add_action( 'admin_notices', 'bitu_insel_hinweis' );
function bitu_insel_hinweis() {
	$seite = get_current_screen();
	if ( ! $seite || ! in_array( $seite->id, array( 'plugins', 'dashboard' ), true ) || ! current_user_can( 'install_plugins' ) ) {
		return;
	}
	$problem = bitu_insel_problem();
	if ( $problem ) {
		echo '<div class="notice notice-warning"><p><strong>BitUcation Insel:</strong> ' . esc_html( $problem ) . '</p></div>';
	}
	$stand = bitu_insel_stimmen_stand();
	if ( 'fehlt' === $stand || 'neu' === $stand ) {
		echo '<div class="notice notice-info"><p><strong>BitUcation Insel: ' . ( 'fehlt' === $stand ? 'Die Stimmen zum Vorlesen fehlen noch.' : 'Es gibt neue Stimmen zum Vorlesen.' ) . '</strong> <a class="button button-primary" href="' . esc_url( bitu_insel_seite_adresse() ) . '">Stimmen holen</a></p></div>';
	}
}

function bitu_insel_seite() {
	$problem = bitu_insel_problem();
	$stand   = bitu_insel_stimmen_stand();
	$liste   = bitu_insel_stimmen_liste();
	$offen   = in_array( $stand, array( 'fehlt', 'neu' ), true ) ? bitu_insel_stimmen_offen() : array();
	$bytes   = 0;
	$alle    = 0;
	foreach ( $liste as $dateien ) {
		foreach ( $dateien as $d ) {
			$alle += $d[0];
		}
	}
	foreach ( $offen as $o ) {
		$bytes += $liste[ $o[0] ][ $o[1] ][0];
	}
	?>
	<div class="wrap" id="bitu-insel-seite">
		<h1>Die Insel ohne Geld</h1>
		<?php if ( $problem ) { ?>
			<div class="notice notice-warning inline"><p><?php echo esc_html( $problem ); ?></p></div>
		<?php } ?>
		<div class="card">
			<h2>1. Das Spiel</h2>
			<p>Es läuft unter <a href="<?php echo esc_url( bitu_insel_adresse() ); ?>" target="_blank" rel="noopener noreferrer"><?php echo esc_html( bitu_insel_adresse() ); ?></a></p>
			<p><a class="button" href="<?php echo esc_url( bitu_insel_adresse() ); ?>" target="_blank" rel="noopener noreferrer">Spiel öffnen</a></p>
		</div>
		<div class="card" id="bitu-insel-stimmen">
			<h2>2. Die Stimmen zum Vorlesen</h2>
			<?php if ( $offen ) { ?>
				<p><strong><?php echo 'fehlt' === $stand ? 'Sie fehlen noch.' : 'Es gibt neue Stimmen.'; ?></strong>
				<?php echo 'fehlt' === $stand ? 'Bis dahin liest die Stimme des Geräts vor und die klingt oft blechern.' : 'Bis dahin gelten die alten weiter.'; ?></p>
				<p>Dein Server holt <?php echo esc_html( max( 1, round( $bytes / 1e6 ) ) ); ?> MB aus dem öffentlichen BitUcation-Repository auf GitHub. Meistens dauert das unter einer Minute.</p>
				<p><button type="button" class="button button-primary button-hero"><?php echo 'fehlt' === $stand ? 'Stimmen holen' : 'Neue Stimmen holen'; ?></button></p>
				<p><progress max="100" value="0" style="display:none;width:100%"></progress></p>
				<p role="status"></p>
			<?php } elseif ( 'extra' === $stand ) { ?>
				<p><span class="dashicons dashicons-yes-alt" style="color:#2f8f3e"></span> Sie kommen aus dem Zusatz-Plugin „BitUcation Insel: Stimmen“.</p>
			<?php } else { ?>
				<p><span class="dashicons dashicons-yes-alt" style="color:#2f8f3e"></span> <strong>Alle da</strong>, <?php echo esc_html( round( $alle / 1e6 ) ); ?> MB.</p>
			<?php } ?>
		</div>
		<div class="card">
			<h2>3. Die Kachel für die Tools-Seite</h2>
			<p>Zieh in Elementor das Widget „Shortcode“ auf die Seite und trag das hier ein:</p>
			<p><input type="text" readonly class="regular-text code" value="[insel_kachel]" aria-label="Shortcode für die Kachel" onclick="this.select()"></p>
			<p>Leere danach den Zwischenspeicher, zum Beispiel in WP Fastest Cache. Sonst sehen Besucher weiter die alte Seite.</p>
		</div>
		<p class="description">BitUcation Insel <?php echo esc_html( BITU_INSEL_VERSION ); ?></p>
	</div>
	<?php if ( $offen ) { ?>
	<script>
	(function () {
		var k = document.getElementById('bitu-insel-stimmen'), b = k.querySelector('button'), s = k.querySelector('[role=status]'), f = k.querySelector('progress'), alle = <?php echo (int) count( $offen ); ?>, zuletzt = alle, versuch = 0;
		function weiter() {
			var x = new XMLHttpRequest(); x.open('POST', ajaxurl); x.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
			x.onload = x.onerror = function () {
				var a = null; try { a = JSON.parse(x.responseText); } catch (e) { a = null; }
				if (a && a.success) {
					if (a.data.offen < zuletzt) { zuletzt = a.data.offen; versuch = 0; }
					if (alle) { f.value = Math.round((alle - a.data.offen) / alle * 100); }
					if (!a.data.offen) { s.innerHTML = '<strong>Fertig!</strong> Das Spiel liest jetzt mit den neuen Stimmen vor.'; b.style.display = 'none'; if (alle) { alle = 0; weiter(); } return; }
					s.textContent = 'Wird ausgepackt, ' + f.value + ' Prozent'; weiter(); return;
				}
				if (++versuch < 4) { s.textContent = 'Das hat nicht geklappt. Neuer Versuch …'; window.setTimeout(weiter, 1500 * versuch); return; }
				f.style.display = 'none'; s.textContent = (a && a.data ? a.data : 'Der Server antwortet nicht.') + ' Versuch es noch einmal. Klappt es nicht, installiere stattdessen das Plugin bitucation-insel-stimmen.zip.'; b.disabled = false; versuch = 0; zuletzt = alle;
			};
			x.send('action=bitu_insel_stimme&_ajax_nonce=<?php echo esc_js( wp_create_nonce( 'bitu_insel_stimme' ) ); ?>');
		}
		b.addEventListener('click', function () { b.disabled = true; f.style.display = ''; f.removeAttribute('value'); s.textContent = 'Wird heruntergeladen …'; weiter(); });
	})();
	</script>
	<?php }
}
