import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb = ({ items }: BreadcrumbProps) => {
  return (
    <nav className="flex items-center gap-2 mb-8">
      <Link to="/" className="text-green hover:text-green/80 transition-colors">
        <Home className="w-5 h-5" />
      </Link>
      
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4 text-txtgrey" />
          {item.href ? (
            <Link 
              to={item.href} 
              className="[font-family:'Montserrat',Helvetica] font-medium text-txtgrey text-base hover:text-green transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="[font-family:'Montserrat',Helvetica] font-medium text-txtblack text-base">
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
};
