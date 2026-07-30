import { Analytics } from "@vercel/analytics/react";
import Router from "./router/Router";

function App() {
    return (
        <>
            <Router />
            <Analytics />
        </>
    );
}

export default App;