const Mainsection = () => {
  return (
    <main className="min-h-screen w-screen bg-gray-100 flex items-center justify-center p-4">
      <form action="">
        <div className="mainsection flex w-full max-w-md flex-col gap-4 rounded-xl bg-white p-6 shadow-lg">
          
          <label htmlFor="title" className="text-sm font-medium text-gray-700">
            Title:
          </label>

          <input
            className="rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            type="text"
            id="title"
            placeholder="Title"
          />

          <label htmlFor="content" className="text-sm font-medium text-gray-700">
            Content:
          </label>

          <textarea
            className="min-h-40 rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            id="content"
            placeholder="Content"
          ></textarea>

          <button className="rounded-md bg-blue-500 px-4 py-2 font-medium text-white hover:bg-blue-600">
            Submit
          </button>

        </div>
      </form>
    </main>
  )
}

export default Mainsection