import { useEffect, useState } from "react";

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchVideos = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://api.freeapi.app/api/v1/public/youtube/videos"
      );

      const result = await response.json();

      // Taking first 15 videos
      setVideos(result.data.data.slice(0, 15));
    } catch (error) {
      console.log("Error fetching videos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <h1>YouTube Videos</h1>

      {videos.map((video) => (
        <div key={video.items.id}>
          <img
            src={
              video.items.snippet.thumbnails.medium.url
            }
            alt={video.items.snippet.title}
            width="300"
          />

          <h2>{video.items.snippet.title}</h2>

          <p>
            {
              video.items.snippet.channelTitle
            }
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;