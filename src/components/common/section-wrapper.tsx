
export default function SectionWrapper({
    children,
}: {
    children?: React.ReactNode;
}) {
    return (
        <section className="mx-auto max-w-7xl sm:px-6 lg:px-2 text-center bg-white  py-5 md:py-14 lg:py-20 px-4 md:px-12">
            <div className="container mx-auto mt-5 md:mt-5 lg:mt-4">
                {children}
            </div>
        </section>
    );
}
