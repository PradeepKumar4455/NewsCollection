import React, { Component } from 'react'
import NavBar from './components/NavBar';
import News from './components/News';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import LoadingBar from 'react-top-loading-bar'


export class App extends Component {
  apiKey=process.env.REACT_APP_NEWS_API
  state = {
  progress: 0
  }
  setProgress = (progress) => {
    this.setState({ progress: progress })
  }
  render() {
    return (
      <div>
        <Router>
          <NavBar />
          <LoadingBar height={3} color="#f11946" progress={this.state.progress}/>
          <Routes>
            <Route path="/" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  key="general" pageSize={10} country={this.country} category="general" />} />
            <Route path="/business" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  key="business" pageSize={10} country={this.country} category="business" />} />
            <Route path="/entertainment" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  key="entertainment" pageSize={10} country={this.country} category="entertainment" />} />
            <Route path="/general" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  key="general2" pageSize={10} country={this.country} category="general" />} />
            <Route path="/health" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  key="health" pageSize={10} country={this.country} category="health" />} />
            <Route path="/science" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  key="science" pageSize={10} country={this.country} category="science" />} />
            <Route path="/sports" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  key="sports" pageSize={10} country={this.country} category="sports" />} />
            <Route path="/technology" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  key="technology" pageSize={10} country={this.country} category="technology" />} />
          </Routes>
        </Router>
      </div>
    );
  }
}

export default App;


