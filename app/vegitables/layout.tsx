import { title } from "@/components/primitives";
export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col items-center justify-center ">
      <h1 className={`${title()} flex py-4 mx-auto bg-[url(/mainimg.jpg)] bg-cover w-screen items-center justify-center
      text-center h-60 dark:text-violet-700      `} >Jaivik</h1>
      <div className=" mx-auto max-w-7xl text-center justify-center my-8">
        {children}
      </div>
    </section>
  );
}