import { Box, Button, Typography } from "@mui/material";
import video from "../assets/84899-587646649.mp4";
import image1 from "../assets/shourav-sheikh-xLfqx4Psf94-unsplash 1.png";
import buttonimg from "../assets/Group 37.png"
import HeaderAuthButtons from "./Button";
import PizzaCard from "./PizzaCard";
import { eventsData, pizza } from "../data/pizza";
import popular from "../assets/Group 54.png";
import group60 from "../assets/Group 60.png";
import topveiw from "../assets/top-view-pepperoni-pizza-with-mushroom-sausages-bell-pepper-olive-corn-black-wooden 1.png";
import poster from "../assets/shourav-sheikh-a66sGfOnnqQ-unsplash 1.png"
export default function Body(){
    return (
        <main className="bg-[#1F0800]">
            <section className="flex md:flex-row flex-col-reverse items-center container mx-auto p-5 justify-between">
                <aside className="md:mx-0 mx-2">
                    <h1 className="text-white font-bold text-6xl">The Fastest Pizza 🍕 Delivery</h1><br />
                    <p className="text-[#A2A2A2]">We will deliver juicy pizza for your family in 30 minutes, if the courier is late - pizza is free!</p><br />
                    <p className="text-[#A2A2A2]">Cooking process:</p><br />
                    <video src={video} poster={poster} className="rounded-2xl h-50 shadow-lg" width={300} controls></video>
                    <div className="flex items-center gap-4 mt-8">
          <Button
            variant="contained"
            sx={{
              background: "linear-gradient(135deg,#ff9a3d,#ff5e1f)",
              borderRadius: "999px",
              textTransform: "none",
              px: 4,
              py: 1.2,
              fontWeight: 600,
              "&:hover": { background: "linear-gradient(135deg,#ff8a24,#ff4d0f)" },
            }}
          >
            To order
          </Button>
          <Button
            variant="text"
            sx={{ color: "#fff", textTransform: "none", fontWeight: 600 }}
          >
            Pizza-Menu
          </Button>
        </div>
                </aside>
                <div>
                    <img src={image1} alt="" />
                </div>
            </section><br />
            <section className="flex flex-col items-center container mx-auto p-5 justify-between">
                <h1 className="text-center text-white font-bold text-5xl">Menu</h1>
                <div className="flex items-center md:flex-nowrap flex-wrap m-20">
                <HeaderAuthButtons title={"Show All"} height={'45px'}/>
                <HeaderAuthButtons title={"Meat"} height={'45px'} bg={'none'}/>
                <HeaderAuthButtons title={"Vegetarian"} height={'45px'} bg={'none'}/>
                <HeaderAuthButtons title={"Sea products"} height={'45px'} bg={'none'}/>
                <HeaderAuthButtons title={"Mushroom"} height={'45px'} bg={'none'}/>
                </div>
                <div className="md:flex grid grid-cols-2 flex-wrap gap-10 items-center mx-auto w-full">
                    {pizza.map((elem, index) => (
                    <PizzaCard key={index} img={elem.img} name={elem.name} text={elem.text}/>
                    ))}
                </div><br />
                <img className="w-full md:h-full" src={popular} alt="" />
                <div className="md:flex grid grid-cols-2 flex-wrap gap-10 items-center mx-auto w-full">
                    {pizza.map((elem, index) => (
                    <PizzaCard key={index} img={elem.img} name={elem.name} text={elem.text}/>
                    ))}
                </div><br />
            </section>
            <Box className="text-white container mx-auto px-4 py-8 md:px-12 md:py-16 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row md:items-center justify-between mb-8 gap-4">
          <div className="order-1 lg:order-2 lg:max-w-sm text-left">
            <Typography variant="h2" component="h1" className="font-bold text-4xl md:text-6xl tracking-wide mb-2 text-white">
              Events
            </Typography>
            <Typography variant="body2" className="text-gray-400 text-sm md:text-base leading-relaxed">
              There are regular events in our pizzeria that will allow you to eat delicious food for a lower price!
            </Typography>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventsData.map((item, index) => (
            <div
              key={index}
              className="relative h-64 rounded-2xl overflow-hidden group shadow-lg flex flex-col justify-between p-6 bg-cover bg-center transition-transform duration-300 hover:scale-[1.02]"
              style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url(${item.image})` }}
            >
              <Typography variant="h6" className="font-bold text-white uppercase text-lg md:text-xl tracking-wider max-w-[80%] leading-snug">
                {item.title}
              </Typography>

              <Button
                variant="contained"
                disableElevation
                className="w-28 bg-gradient-to-r from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 text-white font-medium capitalize rounded-full py-2 text-sm self-start"
              >
                More
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Box>
            <section className="flex md:flex-row flex-col-reverse items-center container mx-auto p-5 justify-between">
                <aside className="text-[#A2A2A2]">
                    <h1 className="text-white font-bold text-3xl">About us</h1><br />
                    <p>In just a couple of years, we have opened 6 outlets in different cities: Kazan, Chelyabinsk, Ufa, Samara, Izhevsk, and in the future we plan to develop the network in other major cities of Russia.</p>
                    <img src={group60} alt="" /><br />
                    <p>The kitchen of each point is at least: 400-500 sq. m. meters, hundreds of employees, smoothly performing work in order to receive / prepare / form / deliver customer orders on time.</p>
                </aside>
                <img src={topveiw} alt="" />
            </section>
        </main>
    )
}