import { getMainPageImages } from '../common/http';
import { Folder, Photo } from 'store/fetched-images/types';

export async function getFolders(): Promise<GetFoldersResult> {
  const unprocessedFolders = await getMainPageImages();
  const sansThumbnails = removeThumbnails(unprocessedFolders);
  return {
    folders: sansThumbnails,
  };
}

type GetFoldersResult = {
  folders: Folder[];
};

const removeThumbnails = (folders: Folder[]) => {
  if (!folders) {
    return [];
  }
  return folders.map((folder: Folder) => {
    const photosSansThumbnail = folder.photos.filter((photo: Photo) => {
      const isThumbnail = photo.photoUrl.split('.').find((part) => part.includes('thumbnail'));
      return !isThumbnail;
    });
    const captionsSansThumbnail = folder.captions.filter((caption: string) => {
      const isThumbnailCaption = caption.startsWith('thumbnail');
      return !isThumbnailCaption;
    });
    return {
      captions: captionsSansThumbnail,
      friendlyName: folder.friendlyName,
      name: folder.name,
      photos: photosSansThumbnail,
    };
  });
};
