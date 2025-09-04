import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="App-secondBlock">Critical <span className='opacity'>state</span></div>
      <div className="App-thirdBlock">
          <div className="animal">
            <img src="/img/macaco.jpg" alt="Macaco" className="imagem-macaco" />
          </div>
          <div className="animal-direito">
            <div className='centralizar-text'>
              <span className=''>natural spaces are shrinking & wildlife numbers are on a rapid decline</span>
            </div>
            <div className='video-container'>
              <video className='video' autoPlay loop muted>
                <source src="/video/VIDEOCAMALEAO.mp4" id='videoCamaleao' type="video/mp4" />
              </video>
            </div>
          </div>
      </div>
    </div>
  );
}

export default App;
