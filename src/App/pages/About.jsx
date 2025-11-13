import './about.css'
import { Container, Row, Col } from 'react-bootstrap'

export default function About() {
  return (
    <Container fluid className="main-container py-1">
      {/* Add gutter spacing between columns */}
      <Row className="g-4 justify-content-center ">
        
        <Col xs={12} md={6} xl={4}>
          <div className="child-container dashboard-stat-card">
            <h1 style={{ marginTop: 40, fontWeight: 'bold' }}>.KREATE</h1>
            <div style={{ margin: 10 }}>
              <h5 style={{ padding: 20 }}>Kreate Technologies doesn’t</h5>
            </div>
            <div style={{ marginBottom: 10 }}>
              <button
                className="btn-click"
                onMouseOver={(e) => e.target.style.background = "#c8eae5ff"}
                onMouseOut={(e) => e.target.style.background = "rgba(255, 248, 31, 0.249)"}
              >
                click me
              </button>
            </div>
          </div>
        </Col>

        <Col xs={12} md={6} xl={4}>
          <div className="child-container dashboard-stat-card">
            <h1 style={{ marginTop: 40, fontWeight: 'bold' }}>.KREATE</h1>
            <div style={{ margin: 10 }}>
              <h5 style={{ padding: 20 }}>
                Kreate Technologies doesn’t only build digital products—we engineer outcomes that matter.
              </h5>
            </div>
            <div style={{ marginBottom: 10 }}>
              <button className="btn-click">click me1</button>
            </div>
          </div>
        </Col>

        <Col xs={12} md={6} xl={4}>
          <div className="child-container dashboard-stat-card">
            <h1 style={{ marginTop: 40, fontWeight: 'bold' }}>.KREATE</h1>
            <div style={{ margin: 10 }}>
              <h5 style={{ padding: 20 }}>
                Kreate Technologies doesn’t only build digital products—we engineer outcomes that matter.
              </h5>
            </div>
            <div style={{ marginBottom: 20 }}>
              <button
                className="btn-click"
                onMouseOver={(e) => e.target.style.background = "#c8eae5ff"}
                onMouseOut={(e) => e.target.style.background = "rgba(255, 248, 31, 0.249)"}
              >
                click me
              </button>
            </div>
          </div>
        </Col>

        
        

        

      </Row >
    </Container>
  )
}
