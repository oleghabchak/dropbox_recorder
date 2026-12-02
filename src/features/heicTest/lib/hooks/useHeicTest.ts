'use client';

import { useState } from 'react';

import { getUploadContext, type PhotoVariant, recordingApi, UploadKind } from '@entities/recording';

import { FORMAT_EXTENSIONS, UploadStatus } from '../../model/const/heicTest.const';
import type { TestRow } from '../../model/types/heicTest.types';
import { sniffImageFormat } from '../utils/sniffImageFormat.util';

let nextId = 0;

const toRow = async (variant: PhotoVariant, file: File): Promise<TestRow> => {
	const format = await sniffImageFormat(file);

	return {
		id: ++nextId,
		variant,
		file,
		reportedType: file.type || '(empty)',
		format,
		status: FORMAT_EXTENSIONS[format] ? UploadStatus.READY : UploadStatus.SKIPPED,
		result: FORMAT_EXTENSIONS[format] ? undefined : 'Not a HEIC, JPEG or PNG file',
	};
};

const uploadRow = async (row: TestRow, extension: string): Promise<string> => {
	const { uploadUrl, fileName } = await recordingApi.createUploadLink({
		kind: UploadKind.PHOTO,
		extension,
		variant: row.variant,
		...getUploadContext(),
	});

	// the File itself is sent: no canvas, no re-encode, the bytes reach Dropbox unchanged
	await recordingApi.uploadFile(uploadUrl, row.file);

	return fileName;
};

export const useHeicTest = () => {
	const [rows, setRows] = useState<TestRow[]>([]);
	const [isUploading, setIsUploading] = useState(false);

	const patchRow = (id: number, patch: Partial<TestRow>) =>
		setRows((current) => current.map((row) => (row.id === id ? { ...row, ...patch } : row)));

	const addFiles = async (variant: PhotoVariant, files: FileList | null) => {
		const added = await Promise.all(Array.from(files ?? [], (file) => toRow(variant, file)));

		setRows((current) => [...current, ...added]);
	};

	const uploadAll = async () => {
		setIsUploading(true);

		// one at a time, so a slow phone connection does not split its bandwidth
		for (const row of rows) {
			const extension = FORMAT_EXTENSIONS[row.format];

			if (!extension || (row.status !== UploadStatus.READY && row.status !== UploadStatus.FAILED)) {
				continue;
			}

			patchRow(row.id, { status: UploadStatus.UPLOADING, result: undefined });

			try {
				patchRow(row.id, { status: UploadStatus.PLACED, result: await uploadRow(row, extension) });
			} catch (error) {
				patchRow(row.id, { status: UploadStatus.FAILED, result: error instanceof Error ? error.message : 'Upload failed' });
			}
		}

		setIsUploading(false);
	};

	const clear = () => setRows([]);

	return { rows, isUploading, addFiles, uploadAll, clear };
};
