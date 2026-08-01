
import Layouts from './components/Layouts';
const App = () => {
   
   return (
    <div className='parent'>
    <Layouts user = "Amazon" job = "Senior UI/UX Designer" work1="Part-Time" work2 = "Senior Level" img='https://images.icon-icons.com/1195/PNG/512/1490889698-amazon_82521.png'  sal = "120/hr" address="Mumbai,India"/>
    <Layouts user = "Google" job = "Graphic Designer" work1="Part-Time" work2 = "Flexible Schedule" img= 'https://img.icons8.com/color/1200/google-logo.jpg' sal = "110/hr" address="Delhi,India"/>
    <Layouts user = "Figma" job = "UX Designer" work1="Full-Time" work2 = "In office" img= 'https://static.vecteezy.com/system/resources/previews/065/386/871/non_2x/figma-logo-icon-figma-app-editable-transparent-background-premium-social-media-design-for-digital-download-free-png.png' sal = "200-250k" address="Banglore,India"/>
    <Layouts user = "Apple" job = "Graphic Designer" work1="Part-Time" work2 = "Flexible Schedule" img= 'https://www.freeiconspng.com/uploads/apple-icon-4.png' sal = "85-120k" address="Madhubani,India"/>
     <Layouts user = "Microsoft" job = "Developer" work1="Full-Time" work2 = "Flexible Schedule" img= 'https://cdn.pixabay.com/photo/2018/05/08/21/29/windows-3384024_960_720.png' sal = "100-120k" address="Kolkata,India"/>
      <Layouts user = "Airbin" job = "Junior UI/UX Designer" work1="Contract" work2 = "Remote" img= 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuVpHaMwf7hTn71LJoUGupzbj0ySosjDJxbEsMrFwV9HFQhyCD3Ahc-xU&s=10' sal = "80k/hr" address="Goa,India" />
    </div>
   )

}
export default App