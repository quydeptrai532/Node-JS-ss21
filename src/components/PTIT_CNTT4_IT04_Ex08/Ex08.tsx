export default function Ex08() {
    return (
        <div className="space-y-6 p-6 bg-gray-100 min-h-screen">
            <div className="flex flex-row gap-4">
                <div className="bg-pink-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold">01</div>
                <div className="bg-indigo-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold">02</div>
                <div className="bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold">03</div>
            </div>

            <div className="flex flex-row-reverse gap-4">
                <div className="bg-pink-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold">01</div>
                <div className="bg-indigo-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold">02</div>
                <div className="bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold">03</div>
            </div>

            <div className="flex justify-center gap-4">
                <div className="bg-pink-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold">01</div>
                <div className="bg-indigo-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold">02</div>
                <div className="bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold">03</div>
            </div>

            <div className="flex w-full">
                <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold">01</div>
                <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold mx-auto">02</div>
                <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold ml-auto">03</div>
            </div>

            <div className="flex w-full">
                <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold">01</div>
                <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold mx-auto">02</div>
                <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold ml-auto">03</div>
            </div>


            <div className="flex w-full">
                <div className="flex-1 text-left">
                    <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold inline-block">01</div>
                </div>
                <div className="flex-1 text-left">
                    <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold inline-block">02</div>
                </div>
                <div className="flex-1 text-left">
                    <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold inline-block">03</div>
                </div>
            </div>


            <div className="flex w-full">
                <div className="flex-1 text-center">
                    <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold inline-block">01</div>
                </div>
                <div className="flex-1 text-center">
                    <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold inline-block">02</div>
                </div>
                <div className="flex-1 text-center">
                    <div className="bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg font-bold inline-block">03</div>
                </div>
            </div>
        </div>
    )
}
