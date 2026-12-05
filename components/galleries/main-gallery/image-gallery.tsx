'use client';
import { lazy, useEffect, useState } from 'react';
import { useColors, useMainImages } from 'store';
import { ImageCard } from '@/components/galleries/image-card';
import { emptyFolder, Folder, Photo } from 'store/fetched-images/types';
import { getIntersectionObserver } from '@/components/navigation/components/scroll-to-top-button/utils';
import { convertAlbumParamToFriendly } from '../../../store/utils';
import { ImageGalleryProps } from './types';
import '../styles.css';

const ScrollToTopButton = lazy(() => import('../../navigation/components/scroll-to-top-button'));

export const ImageGallery = (props: ImageGalleryProps) => {
  const { folders, preselectedAlbum } = props;
  const { currentFolder, updateCurrentFolder, updateFetchedFolders } = useMainImages();
  const { red, green, blue } = useColors();

  const [current, setCurrent] = useState<Folder>(emptyFolder);
  const [wooblerIsVisible, setWooblerIsVisible] = useState(false);

  useEffect(() => {
    const observer = getIntersectionObserver(setWooblerIsVisible);
    const numberOfImages = current?.photos.length;
    const lastImage = `.woh__image-index-${(numberOfImages && numberOfImages - 1) || 'final'}`;
    const trigger = document.querySelector(lastImage)!;
    if (trigger) {
      observer.observe(trigger);
    }

    return () => observer.disconnect();
  }, [current]);

  useEffect(() => {
    document.cookie = `${process.env.NEXT_PUBLIC_FF_PRIVATE_IMAGES_KEY}=${process.env.NEXT_PUBLIC_FF_PRIVATE_IMAGES_ON}; path=/;`;
  });

  useEffect(() => {
    if (folders?.length > 0) {
      updateFetchedFolders(folders);
      const matchingFolder = folders.find((folder) => {
        const converted = convertAlbumParamToFriendly(folder.friendlyName);
        return converted === preselectedAlbum;
      });
      if (matchingFolder) {
        updateCurrentFolder(matchingFolder);
        setCurrent(matchingFolder);
      } else {
        setCurrent(folders[0]);
      }
    }
  }, [folders]);

  useEffect(() => {
    if (currentFolder.name.length > 0) {
      setCurrent(currentFolder);
    }
  }, [currentFolder]);

  if (!folders || !current) {
    return <div>Loading ... </div>;
  }

  return (
    <div className="woh__image-gallery">
      <div className="woh__image-grid">
        {current.photos.map((file: Photo, index: number) => {
          const caption = current.captions[index];
          return (
            <div
              className={`woh__image-wrapper-${index}`}
              key={index}
              style={{ background: `rgb(${red} ${green} ${blue})` }}
            >
              <ImageCard
                albumId={current.name}
                file={file.photoUrl}
                index={index}
                caption={caption}
                captions={current.captions}
                photosLength={current.photos.length}
                red={red}
                green={green}
                blue={blue}
              />
            </div>
          );
        })}
      </div>
      <div style={{ height: '0' }}>{wooblerIsVisible ? <ScrollToTopButton /> : null}</div>
    </div>
  );
};
