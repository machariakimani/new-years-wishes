import Dab from './assets/Dab.jpg';


function Body(){


    return(
        <main className="max-w-4xl mx-auto">
            <section id="hero" className="flex flex-col-reverse justify-center sm:flex-row p-6 items-center gap-8  mb-12">
                <article className="sm:w-1/2">
                <h2 className="max-w-md text-4xl font-bold text-center sm:text-5sl sm:text-left text-slate-900 dark:text-white">
                    We boldly Go <span className="text-indigo-700 dark:text-indigo-300">Where No Rockets</span>  Has Gone Before.....
                </h2>
                <p className="max-w-md text-2xl mt-4 text-center sm:text-left text slate-700 dark:text-slate-400">We're building rockets of the next century today. From the Moon to Mars, Jupiter and beyond...
                </p>

                <p className="max-w-md text-2xl mt-4 text-center sm:text-left text slate-700 dark:text-slate-400">Think Acme Rockets.
                </p>
                </article>

                <img className='w-1/2 rounded-full' src={Dab}  />
            </section>
            <hr className='mx-auto bg-black dark:bg-white w-1/2'/>

            <section id="rockets" className='p-6 my-12 '>
                <h2 className='text-4xl font-bold text-center sm:text-5xl mb-6 text-slate-900 dark:text-white'>Rockets</h2>
           

                
            </section>
            <hr className='mx-auto bg-black dark:bg-white w-1/2'/>

            <section id="testimonials" className='p-6 my-12'>
                <h2 className='text-4xl font-bold text-center sm:text-5xl mb-6 text-slate-900 dark:text-white'>Testimonials</h2>
            </section>
            <hr className='mx-auto bg-black dark:bg-white w-1/2'/>

            <section id="contact" className='p-6 my-12'>
                <h2 className='text-4xl font-bold text-center sm:text-5xl mb-6 text-slate-900 dark:text-white'>Contact Us</h2>
            </section>
            <hr className='mx-auto bg-black dark:bg-white w-1/2'/>

        </main>
    );

}

export default Body