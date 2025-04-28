import Image from "next/image";

interface HomeblogProps {
  main: string;
  sub: string;
  image?: string;
}

const Homeblog = ({ main, sub, image }: HomeblogProps) => {
  return (
    <div className=" bg-neutral-100 opacity-80 hover:opacity-90 
    flex flex-col  gap-4 my-10 dark:text-black 
    
     p-4 rounded-lg">
      {image && (
        <div className=" flex items-center center top-0 relative">
          <Image src={image} alt="home blog image" height={50} width={50}  />
        </div>
      )}
      <span className="text-md text-green-600 font-bold">{main}</span>
      <p>{sub}</p>
      
    </div>
  );
};

export default Homeblog;
