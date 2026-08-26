import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center" style={{ background: 'var(--hero-grad)' }}>
      <div className="text-center px-4">
        <h1 className="mb-4 text-h1 accent-word">404</h1>
        <p className="mb-6 text-lead" style={{ color: 'var(--text-muted)' }}>That page doesn't exist</p>
        <Button variant="hero" asChild>
          <Link to="/">Return to Home</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
