interface PageHeadingProps {
  title: string;
  className?: string;
}

const PageHeading = ({ title, className = "mb-6" }: PageHeadingProps) => (
  <h1 className={`text-2xl md:text-[28px] font-normal text-th-gray-950 leading-tight ${className}`}>
    {title}
  </h1>
);

export default PageHeading;
