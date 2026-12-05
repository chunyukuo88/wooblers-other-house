import { Folder } from '../../../store/fetched-images/types';

export type ImageGalleryProps = {
  folders: Folder[];
  preselectedAlbum: string;
};
