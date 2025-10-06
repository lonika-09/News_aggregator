import NewsAggregator from "./NewsAggregator";

function App() {
  return (
    <div style={{ background: "#f5f5f5", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", padding: "20px", fontSize: "28px" }}>📰 News Aggregator</h1>
      <NewsAggregator />
    </div>
  );
}

export default App;
