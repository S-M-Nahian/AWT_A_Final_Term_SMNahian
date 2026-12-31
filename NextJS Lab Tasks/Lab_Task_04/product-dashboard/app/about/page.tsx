export default function About()
{
    return (
        <div className="max-w-2xl mx-auto">

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6 sm:p-8 space-y-6">

                <h1 className="text-3xl font-bold text-brand-dark dark:text-white">
                    About This Project
                </h1>

                <p className="text-gray-600 dark:text-gray-300 leading-7">
                    Product Inventory Dashboard is a web application
                    developed to manage products and inventory.
                    Users can add, update, delete, search and view
                    products by category.
                </p>

                <div>
                    <h2 className="text-xl font-semibold mb-3">
                        Technologies Used
                    </h2>

                    <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300">

                        <li>Next.js</li>
                        <li>TypeScript</li>
                        <li>Tailwind CSS</li>
                        <li>Axios</li>
                        <li>NestJS</li>
                        <li>PostgreSQL</li>

                    </ul>
                </div>

                <div className="border-t border-gray-300 dark:border-slate-600 pt-5 space-y-2">

                    <h2 className="text-xl font-semibold">
                        Developed By
                    </h2>

                    <p>
                        <strong>Name:</strong> S.M. Nahian
                    </p>

                    <p>
                        <strong>Student ID:</strong> 23-51270-1
                    </p>

                    <p>
                        <strong>University:</strong> AIUB
                    </p>

                </div>

            </div>

        </div>
    );
}