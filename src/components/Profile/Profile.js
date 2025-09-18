import React from 'react';

import RoundButton from 'components/Button/RoundButton';
import './Profile.scss';

import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faFile } from "@fortawesome/free-solid-svg-icons";
import { faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import resume from "assets/docs/rifedResume.pdf";

class Profile extends React.Component {
  render() {
    return (
      <div className="profile-container">
        <div className="profile-name">Rifed OTHMAN</div>
        <div className="profile-title">Software Engineer</div>
        <div className="profile-links-container">
          <a className="profile-link" href="https://github.com/RifedOthman" target="_blank">
            <RoundButton color="accent" style="outlined" hover="glow"
              text={ <FontAwesomeIcon icon={ faGithub } /> }
            />
          </a>
          <a className="profile-link" href={ resume } target="_blank">
            <RoundButton color="accent" style="outlined" hover="glow"
              text={ <FontAwesomeIcon icon={ faFile } /> }
            />
          </a>
          <a className="profile-link" href="https://www.linkedin.com/in/Rifed/" target="_blank">
            <RoundButton color="accent" style="outlined" hover="glow"
              text={ <FontAwesomeIcon icon={ faLinkedinIn } /> }
            />
          </a>
          <a className="profile-link" href="mailto:Rifed.othmen@gmail.com">
            <RoundButton color="accent" style="outlined" hover="glow"
              text={ <FontAwesomeIcon icon={ faEnvelope } /> }
            />
          </a>
        </div>
      </div>
    );
  }
}
export default Profile;