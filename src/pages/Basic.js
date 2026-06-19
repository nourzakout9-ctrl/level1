import Footer from '../components/Footer';
import Header from "../components/Header";
import Content from '../components/Content';
export default function Basic() {
  return (
    <>
<Header/>
{/* <main className='page-content'>Basic pages</main> */}
<Content data="Basic" />
<Footer/>
</>
  )
}