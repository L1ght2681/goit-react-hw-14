import { Component } from 'react';

export default class ImageGalleryItem extends Component {
  render() {
    const { webformatURL, largeImageURL, tags, onImageClick } = this.props;
    return (
      <li className="ImageGalleryItem" onClick={() => onImageClick(largeImageURL)}>
        <img className="ImageGalleryItem-image" src={webformatURL} alt={tags || 'Image'} />
      </li>
    );
  }
}
