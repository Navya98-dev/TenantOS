
import { useState } from "react";
import "./App.css";

function App() {

    const [backendStatus, setBackendStatus] =
        useState("Not checked");

    const [databaseStatus, setDatabaseStatus] =
        useState("Not checked");

    const [loading, setLoading] = useState(false);

    const checkConnection = async () => {

        setLoading(true);
        setBackendStatus("Checking...");
        setDatabaseStatus("Checking...");

        try {

            const response = await fetch(
                "http://localhost:5000/api/health"
            );

            const data = await response.json();

            setBackendStatus("Running");
            setDatabaseStatus(data.database || "Unknown");

        } catch (error) {

            setBackendStatus("Disconnected");
            setDatabaseStatus("Unknown");

            console.error(error);

        } finally {

            setLoading(false);

        }
    };

    return (
        <div className="app">

            <header className="navbar">
                <h2>TenantOS</h2>
            </header>

            <main className="main-content">

                <div className="welcome-card">

                    <h1>Welcome to TenantOS</h1>

                    <p>Multi-Tenant B2B SaaS Platform</p>

                    <div className="status-row">
                        <span>Frontend Status</span>
                        <span className="success">Running</span>
                    </div>

                    <div className="status-row">
                        <span>Backend Status</span>
                        <span className={
                            backendStatus === "Running"
                                ? "success"
                                : backendStatus === "Disconnected"
                                ? "danger"
                                : ""
                        }>
                            {backendStatus}
                        </span>
                    </div>

                    <div className="status-row">
                        <span>Database Status</span>
                        <span className={
                            databaseStatus === "Connected"
                                ? "success"
                                : databaseStatus === "Disconnected"
                                ? "danger"
                                : ""
                        }>
                            {databaseStatus}
                        </span>
                    </div>

                    <button
                        className="check-button"
                        onClick={checkConnection}
                        disabled={loading}
                    >
                        {loading
                            ? "Checking Connection..."
                            : "Check Connection"}
                    </button>

                </div>

            </main>

            <footer>
                TenantOS | Development Environment
            </footer>

        </div>
    );
}

export default App;
