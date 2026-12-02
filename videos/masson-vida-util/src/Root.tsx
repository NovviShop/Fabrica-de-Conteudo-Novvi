import {Composition} from 'remotion';
import {VidaUtil, DURATION} from './VidaUtil';
export const Root = () => (
  <Composition id="VidaUtil" component={VidaUtil} durationInFrames={DURATION} fps={30} width={1080} height={1920} />
);
