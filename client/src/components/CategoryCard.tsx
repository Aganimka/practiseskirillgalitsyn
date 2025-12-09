import { Link } from "react-router-dom";

interface CategoryCardProps {
  id: number;
  title: string;
  image: string;
}

export const CategoryCard = ({ id, title, image }: CategoryCardProps) => {
  return (
    <Link to={`/categories/${id}`}>
      <div className="flex flex-col w-[316px] items-center gap-4 cursor-pointer hover:opacity-90 transition-opacity">
        <img
          className="h-[350px] rounded-xl w-full object-cover"
          alt={title}
          src={image}
        />

        <div className="self-stretch [font-family:'Montserrat',Helvetica] font-medium text-txtblack text-xl text-center tracking-[0] leading-[26px]">
          {title}
        </div>
      </div>
    </Link>
  );
};
