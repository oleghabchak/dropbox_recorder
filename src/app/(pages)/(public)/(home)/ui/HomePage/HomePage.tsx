import { RecordMessage } from '@features/recordMessage';
import { Container } from '@shared/ui/Container';
import { FlexV } from '@shared/ui/Stack';
import { Heading, Text } from '@shared/ui/Typography';

const HomePage = () => (
	<Container>
		<FlexV as={'section'} gap={'20'}>
			<Heading as={'h1'}>Recorder test</Heading>
			<Text>Record a voice message or a short video, then tap Send to upload it to the Dropbox test folder.</Text>
			<RecordMessage />
		</FlexV>
	</Container>
);

export default HomePage;
