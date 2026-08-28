import { useState, useEffect } from 'react';

// In-memory cache so we don't refetch the same track media
const artCache = {};

export default function useAlbumArt(title, artist) {
  const cacheKey = `${artist}-${title}`;
  const cachedTrack = artCache[cacheKey];
  const [artUrl, setArtUrl] = useState(cachedTrack?.artUrl || null);
  const [previewUrl, setPreviewUrl] = useState(cachedTrack?.previewUrl || null);
  const [songUrl, setSongUrl] = useState(cachedTrack?.songUrl || null);
  const [loading, setLoading] = useState(!cachedTrack);

  useEffect(() => {
    if (artCache[cacheKey]) {
      setArtUrl(artCache[cacheKey].artUrl);
      setPreviewUrl(artCache[cacheKey].previewUrl);
      setSongUrl(artCache[cacheKey].songUrl);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    const query = encodeURIComponent(`${title} ${artist}`);
    fetch(
      `https://itunes.apple.com/search?term=${query}&entity=song&limit=1`
    )
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (data.results && data.results.length > 0) {
          // Replace 100x100 with 600x600 for high-res artwork
          const result = data.results[0];
          const url = result.artworkUrl100.replace(
            '100x100',
            '600x600'
          );
          artCache[cacheKey] = {
            artUrl: url,
            previewUrl: result.previewUrl || null,
            songUrl: result.trackViewUrl || null,
          };
          setArtUrl(url);
          setPreviewUrl(result.previewUrl || null);
          setSongUrl(result.trackViewUrl || null);
        }
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [title, artist, cacheKey]);

  return { artUrl, previewUrl, songUrl, loading };
}
