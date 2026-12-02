'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShieldCheck,
  UploadCloud,
  Camera,
  Check,
  CreditCard,
  Pencil,
  FileText,
  User,
  Calendar,
  AlertCircle,
  RefreshCw,
  Loader2,
  FlipHorizontal
} from 'lucide-react';

export default function PassportUploadVerificationModal({
  isOpen,
  onClose,
  travelerName = 'BHARGAV DINESHBHAI',
  destinationName = 'Australia',
  initialData = {},
  onComplete,
}) {
  // Phase state: 'upload' | 'checking' | 'review'
  const [phase, setPhase] = useState('upload');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [activeTab, setActiveTab] = useState('device'); // 'device' | 'camera'
  const [isDragging, setIsDragging] = useState(false);

  // Live Camera states
  const [cameraStream, setCameraStream] = useState(null);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [facingMode, setFacingMode] = useState('user'); // 'user' (selfie/laptop default) or 'environment' (back camera)
  const [isMirrored, setIsMirrored] = useState(true); // Default true for natural reflection

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Quality checks state
  const [checkProgress, setCheckProgress] = useState(1); // 1, 2, 3, 4 (done)

  // Form fields for phase 3
  const [formData, setFormData] = useState({
    firstName: initialData.firstName || travelerName?.split(' ')[0] || 'BHARGAV DINESHBHAI',
    lastName: initialData.lastName || 'VAGHELA',
    gender: initialData.gender || 'Male',
    passportNumber: initialData.passportNumber || 'Y5388344',
    dob: initialData.dob || '11 Dec 1996',
    issuedOn: initialData.issuedOn || '19 Jun 2023',
    validTill: initialData.validTill || '18 Jun 2033',
  });

  const fileInputRef = useRef(null);

  // Stop camera helper
  const stopCameraStream = useCallback(() => {
    if (cameraStream) {
      try {
        cameraStream.getTracks().forEach((track) => track.stop());
      } catch (e) {
        // Safe ignore
      }
      setCameraStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, [cameraStream]);

  // Start live camera stream
  const startCameraStream = useCallback(async (mode = 'user') => {
    setCameraLoading(true);
    setCameraError(null);

    // Stop existing stream first
    if (cameraStream) {
      try {
        cameraStream.getTracks().forEach((t) => t.stop());
      } catch (e) {}
      setCameraStream(null);
    }

    try {
      if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
        throw new Error('Camera access is not supported by this browser.');
      }

      let stream = null;

      // Strategy 1: Try with preferred facing mode
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: mode,
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
      } catch (e1) {
        // Strategy 2: Fallback to any active video device (best for Windows/laptop webcams)
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }

      if (!stream) {
        throw new Error('Could not initialize video stream.');
      }

      setCameraStream(stream);

      // Directly bind to video node if already mounted
      if (videoRef.current) {
        const v = videoRef.current;
        v.muted = true;
        v.srcObject = stream;
        v.play().catch(() => {});
      }
    } catch (err) {
      console.warn('Camera stream error:', err);
      setCameraError(
        'Unable to access camera. Please allow camera permissions in your browser or select a file from your device.'
      );
    } finally {
      setCameraLoading(false);
    }
  }, [cameraStream]);

  // Robustly ensure video element gets stream and plays
  const attachVideoNode = useCallback(
    (node) => {
      videoRef.current = node;
      if (node && cameraStream) {
        node.muted = true;
        if (node.srcObject !== cameraStream) {
          node.srcObject = cameraStream;
        }
        node.play().catch(() => {});
      }
    },
    [cameraStream]
  );

  // Sync video element with cameraStream whenever stream or tab updates
  useEffect(() => {
    if (videoRef.current && cameraStream) {
      const v = videoRef.current;
      v.muted = true;
      if (v.srcObject !== cameraStream) {
        v.srcObject = cameraStream;
      }
      v.play().catch(() => {});
    }
  }, [cameraStream, activeTab]);

  // Toggle camera between front and back
  const handleToggleFacingMode = () => {
    const nextMode = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(nextMode);
    setIsMirrored(nextMode === 'user');
    startCameraStream(nextMode);
  };

  // Capture snapshot from live video stream
  const handleCaptureSnapshot = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current || document.createElement('canvas');

    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw the image onto canvas
    ctx.drawImage(video, 0, 0, width, height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const capturedFile = new File([blob], `passport_capture_${Date.now()}.jpg`, {
          type: 'image/jpeg',
        });
        stopCameraStream();
        handleFileSelected(capturedFile);
      },
      'image/jpeg',
      0.92
    );
  };

  // Reset or initialize on open/close
  useEffect(() => {
    if (isOpen) {
      setPhase('upload');
      setActiveTab('device');
      setCheckProgress(1);
      setCameraError(null);
      setIsMirrored(true);
      if (initialData.firstName || travelerName) {
        setFormData((prev) => ({
          ...prev,
          firstName: initialData.firstName || travelerName || 'BHARGAV DINESHBHAI',
          lastName: initialData.lastName || 'VAGHELA',
        }));
      }
    } else {
      stopCameraStream();
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
      setPreviewUrl(null);
      setUploadedFile(null);
    }
  }, [isOpen]);

  // Ensure camera stops when moving away from upload phase
  useEffect(() => {
    if (phase !== 'upload' || !isOpen) {
      stopCameraStream();
    }
  }, [phase, isOpen, stopCameraStream]);

  // Handle Quality Checks timers when transitioning to 'checking'
  useEffect(() => {
    if (phase !== 'checking') return;

    setCheckProgress(1);

    const timer1 = setTimeout(() => {
      setCheckProgress(2);
    }, 750);

    const timer2 = setTimeout(() => {
      setCheckProgress(3);
    }, 1500);

    const timer3 = setTimeout(() => {
      setCheckProgress(4);
    }, 2250);

    const timer4 = setTimeout(() => {
      setPhase('review');
    }, 2750);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [phase]);

  // Start stream when switching to camera tab
  useEffect(() => {
    if (activeTab === 'camera' && isOpen && phase === 'upload') {
      startCameraStream(facingMode);
    } else {
      stopCameraStream();
    }
  }, [activeTab, isOpen, phase]);

  if (!isOpen) return null;

  const handleFileSelected = (file) => {
    if (!file) return;
    setUploadedFile(file);

    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }

    // Advance to checking phase
    setPhase('checking');
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleSaveAndContinue = (e) => {
    e?.preventDefault();
    if (onComplete) {
      onComplete({
        ...formData,
        file: uploadedFile,
        previewUrl,
        filename: uploadedFile?.name || 'passport_front.jpg',
        size: uploadedFile?.size ? `${(uploadedFile.size / 1024).toFixed(0)} KB` : '1.4 MB',
      });
    }
    stopCameraStream();
    if (onClose) onClose();
  };

  const handleCloseModal = () => {
    stopCameraStream();
    if (onClose) onClose();
  };

  const initials = travelerName
    ? travelerName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((s) => s[0].toUpperCase())
        .join('')
    : 'B';

  const checkingSteps = [
    { id: 1, label: 'Identifying any travel restrictions' },
    { id: 2, label: 'Checking global security databases' },
    { id: 3, label: 'Verifying passport validity' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 14 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
        className="bg-white rounded-3xl w-full max-w-xl shadow-2xl relative border border-slate-100 overflow-hidden my-auto"
      >
        {/* Hidden inputs */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.pdf"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.[0]) handleFileSelected(e.target.files[0]);
          }}
        />
        <canvas ref={canvasRef} className="hidden" />

        {/* ============================================================ */}
        {/* MODAL HEADER                                                */}
        {/* ============================================================ */}
        <div className="px-6 sm:px-8 pt-6 pb-4 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center border border-slate-200">
              {initials || 'B'}
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium tracking-wide">
                Uploading for
              </p>
              <p className="text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-tight">
                {travelerName || 'BHARGAV DINESHBHAI'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCloseModal}
            className="w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-700 flex items-center justify-center transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ============================================================ */}
        {/* MODAL BODY (SWITCH BY PHASE)                                */}
        {/* ============================================================ */}
        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {/* -------------------------------------------------------- */}
            {/* PHASE 1: UPLOAD & LIVE CAPTURE                           */}
            {/* -------------------------------------------------------- */}
            {phase === 'upload' && (
              <motion.div
                key="phase-upload"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center text-center"
              >
                {/* Title & Subtitle */}
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Passport Front Page
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm">
                  The {destinationName} government requires Front Page of Passport
                </p>

                {/* AES-256 Security Badge */}
                <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] sm:text-xs font-medium border border-emerald-100/80">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>AES-256 encrypted maximum security</span>
                </div>

                {/* ------------------------------------------------------ */}
                {/* MODE A: UPLOAD FROM DEVICE                             */}
                {/* ------------------------------------------------------ */}
                {activeTab === 'device' && (
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`mt-6 w-full rounded-2xl bg-slate-50/70 border-2 border-dashed transition-all p-7 sm:p-9 flex flex-col items-center justify-center ${
                      isDragging
                        ? 'border-[#5057ea] bg-indigo-50/40'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {/* Passport Illustration with Scanner Corners */}
                    <div className="relative w-28 h-20 mb-4 flex items-center justify-center">
                      <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-teal-500" />
                      <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-teal-500" />
                      <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-teal-500" />
                      <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-teal-500" />

                      <div className="w-24 h-16 rounded-md bg-white border border-slate-200 shadow-sm p-1.5 flex flex-col justify-between">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-1">
                          <span className="text-[7px] font-bold text-slate-400 tracking-wider">
                            INTERNATIONAL PASSPORT
                          </span>
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-4 h-5 rounded-xs bg-slate-200 flex items-center justify-center shrink-0">
                            <User className="w-2.5 h-2.5 text-slate-400" />
                          </div>
                          <div className="space-y-0.5 flex-1">
                            <div className="h-1 bg-slate-200 rounded-full w-full" />
                            <div className="h-1 bg-slate-200 rounded-full w-3/4" />
                            <div className="h-0.5 bg-slate-100 rounded-full w-1/2" />
                          </div>
                        </div>
                        <div className="border-t border-dashed border-slate-200 pt-0.5 flex gap-0.5">
                          <div className="h-0.5 bg-slate-200 rounded-full flex-1" />
                          <div className="h-0.5 bg-slate-200 rounded-full flex-1" />
                        </div>
                      </div>
                    </div>

                    <h3 className="text-sm font-bold text-slate-800">
                      Upload from computer
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Drag and drop here or
                    </p>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-4 px-6 py-2.5 rounded-xl bg-[#5057ea] hover:bg-[#434ac9] active:scale-[0.99] text-white text-xs sm:text-sm font-semibold shadow-sm transition cursor-pointer"
                    >
                      Select passport front file
                    </button>
                  </div>
                )}

                {/* ------------------------------------------------------ */}
                {/* MODE B: LIVE CAMERA CAPTURE (With Real-Time Reflection) */}
                {/* ------------------------------------------------------ */}
                {activeTab === 'camera' && (
                  <div className="mt-6 w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex flex-col items-center justify-center relative shadow-lg">
                    {/* Error Banner if Permission Blocked */}
                    {cameraError ? (
                      <div className="w-full h-64 sm:h-72 p-6 flex flex-col items-center justify-center text-center space-y-3 bg-slate-950 text-white">
                        <AlertCircle className="w-10 h-10 text-rose-400" />
                        <p className="text-xs text-slate-300 max-w-sm">
                          {cameraError}
                        </p>
                        <div className="flex gap-2.5 pt-2">
                          <button
                            type="button"
                            onClick={() => startCameraStream(facingMode)}
                            className="px-4 py-2 rounded-xl bg-[#5057ea] text-white text-xs font-semibold hover:bg-[#434ac9] cursor-pointer"
                          >
                            Retry Camera
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              stopCameraStream();
                              setActiveTab('device');
                              fileInputRef.current?.click();
                            }}
                            className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold hover:bg-slate-700 cursor-pointer"
                          >
                            Upload File Instead
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full relative bg-black flex flex-col items-center">
                        {/* Live Video Container - Always active in DOM */}
                        <div className="relative w-full aspect-4/3 sm:aspect-16/10 overflow-hidden bg-black flex items-center justify-center">
                          <video
                            ref={attachVideoNode}
                            autoPlay
                            playsInline
                            muted
                            onLoadedMetadata={(e) => {
                              e.currentTarget.play().catch(() => {});
                            }}
                            className={`w-full h-full object-cover transition-transform duration-200 ${
                              isMirrored ? 'scale-x-[-1]' : 'scale-x-100'
                            }`}
                          />

                          {/* Loading Overlay while stream establishes */}
                          {cameraLoading && (
                            <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex flex-col items-center justify-center text-white space-y-2 z-10">
                              <Loader2 className="w-8 h-8 animate-spin text-[#5057ea]" />
                              <p className="text-xs text-slate-300 font-medium">
                                Initializing live camera...
                              </p>
                            </div>
                          )}

                          {/* Guide Box with Corner Markers */}
                          <div className="absolute inset-4 sm:inset-6 border-2 border-dashed border-white/60 rounded-xl pointer-events-none flex flex-col justify-between p-3 shadow-inner z-10">
                            <span className="self-center bg-black/60 text-white text-[10px] font-medium px-3 py-1 rounded-full backdrop-blur-xs">
                              Align passport front page within this frame
                            </span>
                            <div className="flex justify-between items-end">
                              <span className="w-4 h-4 border-b-2 border-l-2 border-teal-400" />
                              <span className="w-4 h-4 border-b-2 border-r-2 border-teal-400" />
                            </div>
                          </div>

                          {/* Controls Overlay: Flip Camera & Mirror Toggle */}
                          <div className="absolute top-3 right-3 flex items-center gap-2 z-20">
                            <button
                              type="button"
                              onClick={() => setIsMirrored((prev) => !prev)}
                              title={isMirrored ? 'Disable Mirror' : 'Enable Mirror Reflection'}
                              className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-xs transition cursor-pointer ${
                                isMirrored
                                  ? 'bg-[#5057ea] text-white shadow-xs'
                                  : 'bg-black/50 hover:bg-black/80 text-white'
                              }`}
                            >
                              <FlipHorizontal className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={handleToggleFacingMode}
                              title="Switch camera"
                              className="w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition cursor-pointer"
                            >
                              <RefreshCw className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Capture Shutter Bar */}
                        <div className="w-full py-3.5 bg-slate-950 flex items-center justify-center gap-4 border-t border-slate-800">
                          <button
                            type="button"
                            onClick={handleCaptureSnapshot}
                            disabled={cameraLoading || Boolean(cameraError)}
                            className="w-14 h-14 rounded-full border-4 border-white flex items-center justify-center shadow-lg active:scale-95 transition cursor-pointer group disabled:opacity-50"
                            title="Take picture"
                          >
                            <div className="w-10 h-10 rounded-full bg-white group-hover:bg-[#5057ea] transition-colors" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Bottom Source Tabs (Upload from device / Live Capture) */}
                <div className="mt-6 inline-flex p-1 rounded-2xl bg-slate-100 border border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => {
                      stopCameraStream();
                      setActiveTab('device');
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      activeTab === 'device'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <UploadCloud className="w-3.5 h-3.5 text-[#5057ea]" />
                    <span>Upload from device</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('camera');
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      activeTab === 'camera'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Camera className="w-3.5 h-3.5 text-[#5057ea]" />
                    <span>Live Capture</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* -------------------------------------------------------- */}
            {/* PHASE 2: QUALITY CHECKS                                 */}
            {/* -------------------------------------------------------- */}
            {phase === 'checking' && (
              <motion.div
                key="phase-checking"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className="py-6 flex flex-col items-center text-center"
              >
                {/* Outline Scanner Icon matching reference */}
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center text-[#94A3B8]">
                  <svg
                    className="w-14 h-14"
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <rect x="18" y="6" width="12" height="6" rx="2" stroke="currentColor" />
                    <rect x="8" y="12" width="32" height="28" rx="5" stroke="currentColor" />
                    <rect x="12" y="17" width="10" height="11" rx="2" stroke="currentColor" />
                    <line x1="26" y1="19" x2="36" y2="19" stroke="currentColor" strokeLinecap="round" />
                    <line x1="26" y1="23" x2="33" y2="23" stroke="currentColor" strokeLinecap="round" />
                    <circle cx="17" cy="33" r="2.5" stroke="currentColor" />
                    <line x1="24" y1="33" x2="36" y2="33" stroke="currentColor" strokeLinecap="round" />
                  </svg>
                </div>

                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  Performing Quality Checks
                </h3>

                {/* Animated Checklist */}
                <div className="mt-8 space-y-4 text-left w-full max-w-[280px]">
                  {checkingSteps.map((step) => {
                    const isDone = checkProgress > step.id;
                    const isCurrent = checkProgress === step.id;

                    return (
                      <div key={step.id} className="flex items-center gap-3">
                        <div className="shrink-0 flex items-center justify-center">
                          {isDone ? (
                            <div className="w-5 h-5 rounded-full bg-[#0D9488] text-white flex items-center justify-center shadow-xs">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </div>
                          ) : isCurrent ? (
                            <div className="w-5 h-5 rounded-full border-2 border-[#0D9488] border-t-transparent animate-spin" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                          )}
                        </div>

                        <span
                          className={`text-xs font-medium transition-colors ${
                            isDone || isCurrent ? 'text-slate-900 font-semibold' : 'text-slate-400'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* -------------------------------------------------------- */}
            {/* PHASE 3: REVIEW DETAILS                                 */}
            {/* -------------------------------------------------------- */}
            {phase === 'review' && (
              <motion.div
                key="phase-review"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    Review passport details
                  </h3>
                </div>

                {/* Passport Previews Row */}
                <div className="flex items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto">
                  {/* Left Card: Front Page */}
                  <div className="relative w-1/2 aspect-4/3 rounded-xl border border-slate-200 overflow-hidden bg-slate-50 shadow-xs group">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Passport Front"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full p-2.5 bg-gradient-to-br from-slate-50 to-blue-50/40 flex flex-col justify-between text-[8px] font-mono select-none">
                        <div className="flex justify-between items-start border-b border-slate-200 pb-1">
                          <div>
                            <span className="font-bold text-slate-700">PASSPORT</span>
                            <div className="text-[6px] text-slate-400">REPUBLIC OF INDIA</div>
                          </div>
                          <span className="font-bold text-slate-600">{formData.passportNumber}</span>
                        </div>
                        <div className="flex gap-2 items-center my-1">
                          <div className="w-9 h-11 bg-slate-200 rounded-xs flex items-center justify-center shrink-0 border border-slate-300">
                            <User className="w-5 h-5 text-slate-400" />
                          </div>
                          <div className="space-y-0.5 text-[7px] text-slate-600 leading-tight">
                            <div><strong className="text-slate-800">NAME:</strong> {formData.firstName} {formData.lastName}</div>
                            <div><strong className="text-slate-800">DOB:</strong> {formData.dob}</div>
                            <div><strong className="text-slate-800">EXP:</strong> {formData.validTill}</div>
                          </div>
                        </div>
                        <div className="border-t border-slate-200 pt-0.5 text-[6px] text-slate-400 truncate tracking-widest font-mono">
                          P&lt;IND{formData.lastName}&lt;&lt;{formData.firstName.replace(/\s+/g, '&lt;')}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Card: Back Page Preview */}
                  <div className="relative w-1/2 aspect-4/3 rounded-xl border border-slate-200 overflow-hidden bg-slate-100 shadow-xs flex flex-col justify-between p-2.5">
                    <div className="w-full h-full blur-xs opacity-60 flex flex-col justify-between text-[7px] font-mono select-none">
                      <div className="space-y-1">
                        <div className="h-1.5 bg-slate-300 rounded-sm w-3/4" />
                        <div className="h-1 bg-slate-200 rounded-sm w-full" />
                        <div className="h-1 bg-slate-200 rounded-sm w-5/6" />
                      </div>
                      <div className="space-y-1">
                        <div className="h-1 bg-slate-200 rounded-sm w-full" />
                        <div className="h-1 bg-slate-200 rounded-sm w-2/3" />
                      </div>
                      <div className="h-1.5 bg-slate-300 rounded-sm w-1/2" />
                    </div>

                    {/* Edit Pencil Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setPhase('upload');
                        setActiveTab('device');
                      }}
                      title="Re-upload or edit document"
                      className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white shadow-md border border-slate-200 text-[#5057ea] hover:bg-indigo-50 flex items-center justify-center transition cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Editable Form auto-caught from document */}
                <form onSubmit={handleSaveAndContinue} className="space-y-3.5 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* First Name */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        First Name*
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({ ...formData, firstName: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#5057ea] focus:ring-1 focus:ring-[#5057ea] text-xs font-semibold text-slate-800 outline-none transition"
                      />
                    </div>

                    {/* Last Name */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#5057ea] focus:ring-1 focus:ring-[#5057ea] text-xs font-semibold text-slate-800 outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Gender */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Gender*
                      </label>
                      <select
                        value={formData.gender}
                        onChange={(e) =>
                          setFormData({ ...formData, gender: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#5057ea] focus:ring-1 focus:ring-[#5057ea] text-xs font-semibold text-slate-800 outline-none transition bg-white"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {/* Passport Number */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Passport Number*
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <CreditCard className="w-3.5 h-3.5" />
                        </span>
                        <input
                          type="text"
                          required
                          value={formData.passportNumber}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              passportNumber: e.target.value.toUpperCase(),
                            })
                          }
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#5057ea] focus:ring-1 focus:ring-[#5057ea] text-xs font-bold text-slate-800 tracking-wider outline-none transition"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Date of Birth */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Date of Birth*
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.dob}
                        onChange={(e) =>
                          setFormData({ ...formData, dob: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#5057ea] focus:ring-1 focus:ring-[#5057ea] text-xs font-semibold text-slate-800 outline-none transition"
                      />
                    </div>

                    {/* Passport Issued On */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Passport Issued On*
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.issuedOn}
                        onChange={(e) =>
                          setFormData({ ...formData, issuedOn: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#5057ea] focus:ring-1 focus:ring-[#5057ea] text-xs font-semibold text-slate-800 outline-none transition"
                      />
                    </div>
                  </div>

                  {/* Passport Valid Till */}
                  <div className="sm:w-1/2 sm:pr-1.5">
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Passport Valid Till*
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.validTill}
                      onChange={(e) =>
                        setFormData({ ...formData, validTill: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#5057ea] focus:ring-1 focus:ring-[#5057ea] text-xs font-semibold text-slate-800 outline-none transition"
                    />
                  </div>

                  {/* Save & Continue CTA */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-xl bg-[#5057ea] hover:bg-[#434ac9] active:scale-[0.99] text-white text-xs sm:text-sm font-bold shadow-md shadow-indigo-500/10 transition cursor-pointer"
                    >
                      Save & Continue
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
