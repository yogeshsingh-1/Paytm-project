export default function () {
  return (
    <div className="absolute top-1/3 left-2/4 ">
      <div className=" rounded-md bg-white shadow-md p-8">
        <form
          action=""
          className="flex gap-3 flex-col justify-center items-center"
        >
          <div>
            <label
              className=" text-xs font-semibold text-center block"
              htmlFor="phone"
            >
              Phone Number
            </label>

            <input
              className="px-4 py-1 rounded bg-zinc-300 opacity-30 w-full placeholder:text-black border-none outline-none focus:bg-zinc-300"
              id="phone"
              type="text"
              placeholder="Enter Number"
            />
          </div>
          <div className="">
            <label
              className=" text-xs font-semibold text-center block"
              htmlFor="amount"
            >
              Amount
            </label>
            <input
              className="px-4 py-1 rounded bg-zinc-300 opacity-30 w-full placeholder:text-black border-none outline-none focus:bg-zinc-300"
              id="amount"
              type="text"
              placeholder="Enter Amount"
            />
          </div>
          <div>
            <button className="px-6 py-1 rounded-md bg-black text-white ">
              Pay
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
