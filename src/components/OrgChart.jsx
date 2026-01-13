import { FaUserTie, FaUsers, FaUserCheck, FaClipboardList } from 'react-icons/fa'
import './OrgChart.css'

const OrgChart = () => {
  return (
    <div className="org-chart-container">
      <div className="org-chart">
        {/* Program Director */}
        <div className="org-level director-level">
          <div className="org-box director-box">
            <FaUserTie className="org-icon" />
            <h3>PROGRAM DIRECTOR</h3>
            <p className="org-subtitle">Overall Oversight, Compliance & Authority</p>
            <div className="org-responsibilities">
              <p>• COMAR 10.09.56 compliance</p>
              <p>• Incident investigation & reporting</p>
              <p>• Final supervisory and policy authority</p>
              <p>• Medicaid oversight</p>
            </div>
          </div>
        </div>

        {/* Connector Line */}
        <div className="org-connector"></div>

        {/* Supervisor Level */}
        <div className="org-level supervisor-level">
          <div className="org-box supervisor-box">
            <FaUserCheck className="org-icon" />
            <h4>IISS SUPERVISOR OF DIRECT CARE WORKERS</h4>
            <p className="org-comar">COMAR 10.09.56.06</p>
            <div className="org-responsibilities">
              <p>• Professional supervision</p>
              <p>• Staff consultation</p>
              <p>• Behavior guidance</p>
              <p>• No direct services</p>
              <p>• No Medicaid billing</p>
            </div>
          </div>

          <div className="org-box supervisor-box">
            <FaUserCheck className="org-icon" />
            <h4>RESPITE SUPERVISOR OF CARE WORKERS</h4>
            <p className="org-comar">COMAR 10.09.56.07</p>
            <div className="org-responsibilities">
              <p>• Professional oversight</p>
              <p>• Staff consultation</p>
              <p>• Safety guidance</p>
              <p>• No direct services</p>
              <p>• No Medicaid billing</p>
            </div>
          </div>

          <div className="org-box coordinator-box">
            <FaClipboardList className="org-icon" />
            <h4>PROGRAM COORDINATOR</h4>
            <p className="org-comar">Internal Administrative Role</p>
            <div className="org-responsibilities">
              <p>• Reports directly to Program Director</p>
              <p>• Scheduling & admin support</p>
              <p>• Documentation tracking</p>
              <p>• Onboarding & communication</p>
              <p>• No supervision of care staff</p>
              <p>• No incident investigation</p>
              <p>• No Medicaid billing</p>
            </div>
          </div>
        </div>

        {/* Connector Lines */}
        <div className="org-connectors">
          <div className="org-connector-line"></div>
          <div className="org-connector-line"></div>
        </div>

        {/* Direct Care Workers Level */}
        <div className="org-level worker-level">
          <div className="org-box worker-box">
            <FaUsers className="org-icon" />
            <h4>IISS DIRECT CARE WORKERS</h4>
            <div className="org-responsibilities">
              <p>• One-to-one IISS services</p>
              <p>• Follow PCP & authorization</p>
              <p>• Document service delivery</p>
              <p>• Work under qualified supervision</p>
            </div>
          </div>

          <div className="org-box worker-box">
            <FaUsers className="org-icon" />
            <h4>RESPITE CARE WORKERS</h4>
            <div className="org-responsibilities">
              <p>• One-to-one respite</p>
              <p>• Follow PCP & authorization</p>
              <p>• Document service delivery</p>
              <p>• Work under qualified supervision</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrgChart
