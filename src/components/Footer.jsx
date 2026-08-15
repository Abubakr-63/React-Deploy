import social from "../assets/Group 46.png"
export default function Footer(){
    return (
        <footer className="bg-[#0F0600]">
            <section className="container mx-auto p-5 flex md:flex-row flex-col items-start justify-between">
            <h1 className="text-[#FE6831] font-bold text-3xl">pizzashop</h1><br />
            <div className="md:flex grid grid-cols-2 w-full justify-between md:mx-10 mx-0 gap-5">
            <div className="text-[#515151] flex flex-col items-start gap-2">
                <p className="text-white font-bold">Home</p>
                <p>To Order</p>
                <p>About us</p>
                <p>Events</p>
                <p>Menu</p>
            </div>
            <div className="text-[#515151] flex flex-col items-start gap-2">
                <p className="text-white font-bold">Events</p>
                <p>3 Pizza 1 Free Coffee</p>
                <p>2 Pizza for 1 Price</p>
                <p>Kitchen Tour</p>
            </div>
            <div className="text-[#515151] flex flex-col items-start gap-2">
                <p className="text-white font-bold">Menu</p>
                <p>Show All</p>
                <p>Seaproducts</p>
                <p>Vegan</p>
                <p>Meat</p>
            </div>
            <div className="text-[#515151] flex flex-col items-start gap-2">
                <p className="text-white font-bold">About Us</p>
                <p>Our History</p>
                <p>Why We?</p>
            </div>
            </div>
            </section>
            <section className="container mx-auto p-5 flex items-center justify-between">
                <h1 className="text-[#FF662E] md:text-2xl text-xl">+7 (937) 333-55-33</h1>
                <img src={social} alt="" />
            </section>
        </footer>
    )
}