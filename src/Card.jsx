function Card(){

    return(
        <div>
            <ul className='list-none mx-auto my-12 flex flex-col sm:flex-row items-center gap-8  '>
                    <li className='flex flex-col items-center border border-solid border-slate-900 dark:border-gray-100 bg-white py-6 px-2 rounded-3xl shadow-xl w-2/3 sm:w-5/6'>
                    
                    <img src={Dab} className='w-1/2 mb-6 '/>
                    <h3 className="text-3xl text-center text-slate-900 dark:text-white">{}</h3>
                    <p className="hidden sm:block text-3xl text-center mt-2 text-slate-500 dark:text-slate-400">$</p>
                    <p>{}</p>
                    </li>


                    
                </ul>
        </div>
    );

}
export default Card