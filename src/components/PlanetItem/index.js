import {Component} from 'react'
import './index.css'

class PlanetItem extends Component {
  render() {
    const {details} = this.props
    const {name, imageUrl, description} = details
    return (
      <div className="slide-element">
        <img className="planet-image" alt={`planet ${name}`} src={imageUrl} />
        <h1 className="name">{name}</h1>
        <p className="description">{description}</p>
      </div>
    )
  }
}

export default PlanetItem
