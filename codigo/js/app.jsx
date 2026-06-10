// ============================================================
//  Brasil em Órbita — roteador + mount
// ============================================================
function useRoute() {
  const [route, setRoute] = React.useState(() => window.location.hash || "#/");
  React.useEffect(() => {
    const on = () => { setRoute(window.location.hash || "#/"); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

function App() {
  const route = useRoute();
  const isAgora = route.indexOf("agora") !== -1;
  React.useEffect(() => {
    document.body.classList.toggle("on-agora", isAgora);
  }, [isAgora]);
  return isAgora ? <Agora /> : <Home />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
