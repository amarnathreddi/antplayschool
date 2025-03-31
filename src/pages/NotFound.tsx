
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center px-4">
        <h1 className="text-6xl md:text-8xl font-display text-preschool-blue mb-4">404</h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8">Oops! We couldn't find that page</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button className="bg-preschool-blue hover:bg-blue-600 px-6">
              Return to Home
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" className="border-preschool-blue text-preschool-blue hover:bg-preschool-blue hover:text-white px-6">
              Contact Us
            </Button>
          </Link>
        </div>
        <div className="mt-12">
          <img 
            src="/lovable-uploads/e39dea18-d554-40d6-81c2-7ad3b166c8e6.png" 
            alt="Ant Play School Logo" 
            className="h-24 w-24 mx-auto opacity-50"
          />
        </div>
      </div>
    </div>
  );
};

export default NotFound;
