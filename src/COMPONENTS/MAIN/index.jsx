import './main.css'
import { MdPeopleAlt } from "react-icons/md";
import { PiShieldWarningFill } from "react-icons/pi";
import { GiChest } from "react-icons/gi";
import { PiBookBookmark } from "react-icons/pi";
import rtg6 from '../../assets/Rectangle (6).png'
import rtg7 from '../../assets/Rectangle (7).png'
import rtg8 from '../../assets/Rectangle (8).png'
import rtg9 from '../../assets/Rectangle (9).png'
export function Index(){
    return(
    <main>
        <section className="section-1">
            <h1 className='h-h1'>The right plan for when <br /> things don't go as planned</h1>
            <p className='h-p'>Not prepared? You're not alone. Emergency planning is  <br />overwhelming. We work with experts to make the hard parts easy, so <br /> you can have confidence when it matters most.</p>
       <div className="div-2-cont">
        <div className="div-1-n">
<div className="card">
<img className='rtg' src={rtg9} alt="" />
<p className='icon-p'><MdPeopleAlt  size={30} color='purple' className='icon'/></p>
<h1 className="h1-card">Create your family's <br /> emergency plan</h1>
<p className="p-card">
 Our app is tailored to you, your family and your <br /> little dog, too.  We tell you what you need to stay safe  <br />from hurricanes to wildfires and everything in between.
</p>
</div>
<div className="card2">
<img className='rtg' src={rtg8} alt="" />
<p className='icon-p'><PiShieldWarningFill   size={30} color='#28514F' className='icon'/></p>
<h1 className="h1-card">Know exactly what <br /> to do when an <br />emergency strikes</h1>
<p className="p-card">
When disasters happen, harbor automatically <br />activates your readiness plan and sends you <br />personalized, on-demand info when it matters <br />the most.
</p>
</div>
</div>
<div className="div-2-n">
<div className="card3">

<p className='icon-p'>< GiChest  size={30} color='#28514F' className='icon'/></p>
<h1 className="h1-card">Know exactly what <br /> to do when an <br />emergency strikes</h1>
<p className="p-card">
When disasters happen, harbor automatically <br />activates your readiness plan and sends you <br />personalized, on-demand info when it matters <br />the most.
</p>
<img className='rtg' src={rtg7} alt="" />
</div>
<div className="card4">

<p className='icon-p'>< PiBookBookmark   size={30} color='#28514F' className='icon'/></p>
<h1 className="h1-card">Know exactly what <br /> to do when an <br />emergency strikes</h1>
<p className="p-card">
When disasters happen, harbor automatically <br />activates your readiness plan and sends you <br />personalized, on-demand info when it matters <br />the most.
</p>
<img className='rtg' src={rtg6} alt="" />
</div>
</div>
       </div>
        </section>




    </main>
)
}