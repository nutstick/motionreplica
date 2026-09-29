import { blueprintCards } from '../lib/blueprints';
import { BlueprintLibrary } from './_components/blueprint-library';

export default function Page() {
  return <BlueprintLibrary blueprints={blueprintCards} />;
}
