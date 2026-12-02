import '../../App.css'

import Collab1 from '../../assets/images/landing-page/collaborators/regiomontacos.png'

function Collaborators() {
    return(
        <section className="Landing-Collaborators landing-section">
          
          <h3 className="font-inter font-semibold text-xl text-text dark:text-white">Our collaborators</h3>
          <div className ="Collaborators-carousel">
            <div className="Collaborators-group">
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
            </div>

            <div aria-hidden className="Collaborators-group">
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
            </div>
          </div>
        </section>
    );
}
export default Collaborators;