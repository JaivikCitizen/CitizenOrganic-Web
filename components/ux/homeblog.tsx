import Image from "next/image";

interface HomeblogProps {
  main: string;
  sub: string;
  image?: string;
}

const Homeblog = ({ main, sub, image }: HomeblogProps) => {
  return (
    <div className=" bg-transparent opacity-80 hover:opacity-90 
    flex flex-col  gap-4 dark:text-black p-2
     rounded-lg">
      {image && (
        <div className=" flex items-center center top-0 relative">
          <Image src={image} alt="home blog image" height={100} width={100}  />
        </div>
      )}
      <span className="text-md text-green-600 font-bold">{main}</span>
      <p className="dark:text-neutral-200">{sub}</p>
      
    </div>
  );
};

export default Homeblog;
