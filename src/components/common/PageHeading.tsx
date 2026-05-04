interface PageHeadingProps {
  title: string;
}

const PageHeading = ({ title }: PageHeadingProps) => (
  <h1 className="text-2xl md:text-[28px] font-normal text-gray-950 leading-tight mb-6">
    {title}
  </h1>
);

export default PageHeading;
