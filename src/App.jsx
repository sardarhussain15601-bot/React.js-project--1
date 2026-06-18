import Card from './component/card'
const App = () => {

const jobOpenings = [
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    name: "Google",
    datePosted: "3 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$28/hr",
    location: "Peshawar, Pakistan"
  },
  {
    brandLogo: "https://i0.wp.com/www.printmag.com/wp-content/uploads/2012/09/2a34d8_0780274467a2423dad8f53021b21caadmv2.png?w=376&quality=80&ssl=1",
    name: "Microsoft",
    datePosted: "1 week ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$45/hr",
    location: "Islamabad, Pakistan"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    name: "Amazon",
    datePosted: "5 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$22/hr",
    location: "Lahore, Pakistan"
  },
  {
    brandLogo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
    name: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$35/hr",
    location: "Karachi, Pakistan"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/074/690/257/non_2x/netflex-logo-symbol-mark-img-illustration-free-png.png",
    name: "Netflix",
    datePosted: "10 days ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$50/hr",
    location: "Rawalpindi, Pakistan"
  },
  {
    brandLogo: "https://i.pinimg.com/736x/60/6b/c0/606bc0717982547e555a514b479365a0.jpg",
    name: "Apple",
    datePosted: "4 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$42/hr",
    location: "Faisalabad, Pakistan"
  },
  {
    brandLogo: "https://www.freepnglogos.com/uploads/spotify-logo-png/spotify-logo-spotify-symbol-3.png",
    name: "Spotify",
    datePosted: "6 days ago",
    post: "QA Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$20/hr",
    location: "Multan, Pakistan"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2018/02/Logo-Tesla.jpg",
    name: "Tesla",
    datePosted: "8 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Quetta, Pakistan"
  },
  {
    brandLogo: "https://cdn-icons-png.flaticon.com/512/5436/5436922.png",
    name: "Adobe",
    datePosted: "2 days ago",
    post: "Graphic Designer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$30/hr",
    location: "Hyderabad, Pakistan"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Slack_icon_2019.svg/250px-Slack_icon_2019.svg.png",
    name: "Slack",
    datePosted: "10 weeks ago",
    post: "Product Manager",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hr",
    location: "Peshawar, Pakistan"
  }
];

  return (
  
    <div className="parent">
      {jobOpenings.map(function(elem){

        return <Card company={elem.name} date={elem.datePosted} logo={elem.brandLogo} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} loc={elem.location} />
      })}
       
    </div>
    
  )
}

export default App