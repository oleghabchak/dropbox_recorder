import type { RecordingKind, UploadContext, UploadLinkRequest } from '@entities/recording';

import type { LogLevel } from '../const/activityLog.const';

export type Browser = 'safari' | 'chrome' | 'other';

export type PermissionHelpKey = 'ios-safari' | 'ios-chrome' | 'ios-standalone' | 'android' | 'other';

export type Recording = UploadContext & {
	kind: RecordingKind;
	blob: Blob;
	url: string;
	mimeType: string;
	extension: string | undefined;
	durationMs: number;
	// normalised 0..1 levels sampled while recording, for the review waveform
	levels: number[];
};

export type RecorderError = {
	name: string;
	message: string;
	isPermission: boolean;
	helpKey: PermissionHelpKey;
};

export type SendRecordingVariables = UploadLinkRequest & { blob: Blob };

export type PermissionHelp = {
	title: string;
	steps: readonly string[];
};

export type LogEntry = {
	id: number;
	at: number;
	level: LogLevel;
	message: string;
	detail?: string;
};

export type InstallHintKey = 'ios' | 'android';

// mutable capture resources, held in a ref so closing them never waits for a render
export type CaptureSession = {
	stream: MediaStream | null;
	audioContext: AudioContext | null;
	analyser: AnalyserNode | null;
	recorder: MediaRecorder | null;
	timeoutId: number | undefined;
	levels: number[];
	buffer: Uint8Array<ArrayBuffer>;
};

export type UploadStage = 'uploading' | 'placed' | 'failed';

export type RecordingDetail = {
	label: string;
	value: string;
};
