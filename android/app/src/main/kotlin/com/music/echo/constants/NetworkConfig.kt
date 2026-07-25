package iad1tya.echo.music.constants

/**
 * NetworkConfig
 * 
 * Centralized registry for all primary external API endpoints, services, and web base URLs
 * consumed across the Openify ecosystem.
 */
object NetworkConfig {
    // YouTube Music & InnerTube API
    const val YOUTUBE_MUSIC_BASE_URL = "https://music.youtube.com"
    const val YOUTUBE_BASE_URL = "https://www.youtube.com"
    const val YOUTUBE_SHORT_URL = "https://youtu.be"

    // Apple Music & Canvas Services
    const val APPLE_MUSIC_BASE_URL = "https://beta.music.apple.com"
    const val APPLE_MUSIC_API_BASE = "https://amp-api.music.apple.com"

    // Synced Lyrics APIs
    const val LRCLIB_API_BASE = "https://lrclib.net/api"
    const val KUGOU_SEARCH_API = "http://mobilecdn.kugou.com/api/v3/search/song"
    const val KUGOU_LYRICS_API = "http://krcs.kugou.com/search"

    // Scrobbling & Integrations
    const val LISTENBRAINZ_API_BASE = "https://api.listenbrainz.org/1"
    const val DISCORD_OAUTH_AUTHORIZE = "https://discord.com/api/oauth2/authorize"

    // Audio Recognition & Share Services
    const val ODESLI_SONG_LINK_BASE = "https://song.link"
    const val SPONSORBLOCK_API_BASE = "https://sponsor.ajay.app/api"
}
