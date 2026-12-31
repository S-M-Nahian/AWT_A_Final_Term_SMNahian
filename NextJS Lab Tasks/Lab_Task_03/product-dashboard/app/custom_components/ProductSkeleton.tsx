type ProductSkeletonProps = {
    count?: number;
};

export default function ProductSkeleton({
    count = 6
}: ProductSkeletonProps)
{
    return (
        <div role="status" aria-label="Loading products">

            <div className={
                count === 1
                    ? "max-w-2xl mx-auto"
                    : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            }>

                {Array.from({ length: count }).map((_, index) => (

                    <div
                        key={index}
                        className="bg-gray-200 dark:bg-slate-800 rounded-xl shadow-sm p-6 space-y-4 animate-pulse motion-reduce:animate-none"
                    >

                        <div className="h-7 w-3/4 bg-gray-300 dark:bg-slate-600 rounded" />

                        <div className="h-4 w-1/2 bg-gray-300 dark:bg-slate-600 rounded" />

                        <div className="h-4 w-2/3 bg-gray-300 dark:bg-slate-600 rounded" />

                        <div className="h-4 w-1/3 bg-gray-300 dark:bg-slate-600 rounded" />

                        <div className="h-4 w-full bg-gray-300 dark:bg-slate-600 rounded" />

                        <div className="h-6 w-20 bg-gray-300 dark:bg-slate-600 rounded-full" />

                        <div className="h-10 w-32 bg-gray-300 dark:bg-slate-600 rounded-lg" />

                    </div>

                ))}

            </div>

        </div>
    );
}
