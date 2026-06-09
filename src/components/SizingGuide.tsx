/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Ruler, Sparkles, HelpCircle, ArrowRight, Check } from 'lucide-react';
import { NailInputs, NailSize } from '../types';

interface SizingGuideProps {
  onApplySizePreference: (size: NailSize) => void;
  selectedGlobalSize: NailSize | null;
}

const SIZE_TARGETS: Record<NailSize, number[]> = {
  XS: [14, 10, 11, 10, 8],
  S: [15, 11, 12, 11, 8],
  M: [16, 12, 13, 12, 9],
  L: [18, 13, 14, 13, 10],
};

const SIZE_LABELS: Record<NailSize, string[]> = {
  XS: ['14mm', '10mm', '11mm', '10mm', '8mm'],
  S: ['15mm', '11mm', '12mm', '11mm', '8mm'],
  M: ['16mm', '12mm', '13mm', '12mm', '9mm'],
  L: ['18mm', '13mm', '14mm', '13mm', '10mm'],
};

export default function SizingGuide({
  onApplySizePreference,
  selectedGlobalSize,
}: SizingGuideProps) {
  const [inputs, setInputs] = useState<NailInputs>({
    thumb: '',
    index: '',
    middle: '',
    ring: '',
    pinky: '',
  });

  const [recommendedSize, setRecommendedSize] = useState<NailSize | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleInputChange = (finger: keyof NailInputs, value: string) => {
    const updated = { ...inputs, [finger]: value };
    setInputs(updated);
    setErrorMessage(null);

    // Dynamic instant calculations as they type, if all inputs have valid positive floats
    const allFilled = (Object.keys(updated) as Array<keyof NailInputs>).every(
      (k) => updated[k] !== '' && parseFloat(updated[k]) > 0
    );
    if (allFilled) {
      calculate(updated, false);
    }
  };

  const calculate = (currentInputs: NailInputs, shouldAlert: boolean) => {
    const parsed = [
      parseFloat(currentInputs.thumb) || 0,
      parseFloat(currentInputs.index) || 0,
      parseFloat(currentInputs.middle) || 0,
      parseFloat(currentInputs.ring) || 0,
      parseFloat(currentInputs.pinky) || 0,
    ];

    if (parsed.includes(0)) {
      if (shouldAlert) {
        setErrorMessage('Kindly enter valid positive numbers for all fingers to find your perfect fit.');
      }
      return;
    }

    // Heuristic: Must fit the nail. If even one finger is larger than target, check next size.
    // If between sizes, choose the smallest size that is >= input for all fingers.
    let matched: NailSize = 'L'; // Default to largest
    const sizes: NailSize[] = ['XS', 'S', 'M', 'L'];

    for (const size of sizes) {
      const targets = SIZE_TARGETS[size];
      const fitsThisSize = parsed.every((val, index) => val <= targets[index]);
      if (fitsThisSize) {
        matched = size;
        break;
      }
    }

    setRecommendedSize(matched);
  };

  const handleManualCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    calculate(inputs, true);
  };

  const applySize = () => {
    if (recommendedSize) {
      onApplySizePreference(recommendedSize);
    }
  };

  const resetInputs = () => {
    setInputs({
      thumb: '',
      index: '',
      middle: '',
      ring: '',
      pinky: '',
    });
    setRecommendedSize(null);
    setErrorMessage(null);
  };

  return (
    <section id="sizing" className="py-20 bg-[#fbf9f7]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/5 px-3 py-1.5 rounded-full inline-block mb-3">
            tailleXS Sizing Suite
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-on-surface font-serif mb-4">
            Find Your Perfect Fit
          </h2>
          <p className="text-on-surface-variant text-base md:text-lg">
            Discover your ideal press-on size with our comprehensive guide. Precision crafting begins with accurate measurements.
          </p>
        </div>

        {/* Measuring Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="group bg-surface-container-low p-8 rounded-xl border border-outline-variant/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xs">
            <div className="aspect-video mb-8 overflow-hidden rounded-lg bg-surface relative">
              <img
                alt="Measuring nail width with a ruler in millimeters"
                className="w-full h-full object-cover grayscale-20 transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBW1JVE0xTxq1TLXa1Xd8hEjjni_AYC6OAhIaOfWhkas_j2zHblJCThMJ09J1RpV2g8CoDIo0nA2eovtT2p3vW0557V79JyQhrAa0wfrfEa9be3klZligWUIqfsIGPjxvoA2tmcgqPAN_XmQ8HacsaOv3XEsARSQdJHms7SF5Z7PczBJjKDZMbTIVdySdB8mu0EwZgzTn1cQO6kxfrTBRdIZR4M3kNoQ1d6kRfIkQd5ae16oa4zIzq29ljPG8qpChpKGlj1-kMNaQD8"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-white/95 text-on-surface text-xs font-extrabold px-2.5 py-1 rounded shadow-xs font-serif uppercase tracking-wider">
                Method A
              </div>
            </div>
            <h3 className="text-xl font-semibold text-primary font-serif mb-3">
              Step 1: Measure with a Ruler
            </h3>
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              Using a soft measuring tape or a strip of paper, measure the widest part of each nail bed in millimeters (mm). If using paper, mark the edges and measure the distance against a flat ruler afterward. Make sure you measure the widest midpoint horizontal span.
            </p>
          </div>

          <div className="group bg-surface-container-low p-8 rounded-xl border border-outline-variant/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xs">
            <div className="aspect-video mb-8 overflow-hidden rounded-lg bg-surface relative">
              <img
                alt="Comparing nail size to a coin for reference scaling"
                className="w-full h-full object-cover grayscale-20 transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr4wcUF7rajHKuZvpsfRVG6cvmgiWpUQDlrEwE-8TzupNuRamIO2QYNEX5zirkgIGIkA0euavaXQ3sh4HfvWSLFGNXZpDBkwZbl0RJV7pd1ulb_GAAQUS5vGj_gom_FkkVUBDewRGbdflflZ-0K5k_7marF4evnCTf7gLN8kAPqgVN_b3XjBtKl4JjNftwsIo5FFUYfwxQy1EjVpQrzWcOTwYQqJYwieqf4DJfbH74JMROZwqOJKeYTubGAG7OMqqXmJup2VVpt6Bk"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-white/95 text-on-surface text-xs font-extrabold px-2.5 py-1 rounded shadow-xs font-serif uppercase tracking-wider">
                Method B
              </div>
            </div>
            <h3 className="text-xl font-semibold text-primary font-serif mb-3">
              Step 2: Measure with a Coin
            </h3>
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              No ruler nearby? Place a standard coin next to your finger on a flat surface and take a top-down, straight-angle photo. The coin serves as a universal scale reference to help determine your unique nail proportions with extreme precision.
            </p>
          </div>
        </div>

        {/* Interactive Size Calculator Section */}
        <div className="bg-surface-container-low p-8 md:p-12 rounded-2xl border border-outline-variant/45 mb-16 shadow-xs max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex p-3 rounded-full bg-primary/10 text-primary mb-3">
              <Ruler className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold font-serif text-primary">Interactive Size Calculator</h3>
            <p className="text-sm text-on-surface-variant mt-1">
              Enter your measurements in millimeters for each finger to instantly display your recommended boutique set size.
            </p>
          </div>

          <form onSubmit={handleManualCalculate} className="space-y-8">
            {/* 5 Finger Inputs */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {(Object.keys(inputs) as Array<keyof NailInputs>).map((finger) => (
                <div key={finger} className="relative group bg-white p-4 rounded-xl border border-outline-variant/30 flex flex-col justify-between">
                  <span className="text-xs font-extrabold tracking-widest text-[#737873] uppercase mb-2">
                    {finger}
                  </span>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="5"
                      max="25"
                      id={`input-${finger}`}
                      className="w-full text-center text-lg font-bold text-on-surface focus:outline-none placeholder-outline-variant/60 py-1 bg-transparent border-b-2 border-outline-variant/40 focus:border-primary focus:ring-0"
                      placeholder="--"
                      value={inputs[finger]}
                      onChange={(e) => handleInputChange(finger, e.target.value)}
                    />
                    <span className="absolute right-0 bottom-1 text-[11px] text-on-surface-variant font-medium">
                      mm
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {errorMessage && (
              <p className="text-sm text-red-700 font-medium text-center animate-fade-in" id="calc-error">
                {errorMessage}
              </p>
            )}

            {/* Actions & Dynamic Results */}
            <div className="flex flex-col items-center pt-2 space-y-6">
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded border border-primary hover:bg-primary/95 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-xs cursor-pointer"
                  id="calc-submit-btn"
                >
                  Calculate My Size
                </button>
                <button
                  type="button"
                  onClick={resetInputs}
                  className="px-6 py-3.5 bg-transparent text-on-surface text-xs font-bold uppercase tracking-wider rounded border border-outline hover:bg-surface-container transition-all duration-200 cursor-pointer"
                  id="calc-reset-btn"
                >
                  Clear Inputs
                </button>
              </div>

              {/* High-quality styled dynamic recommendations container */}
              {recommendedSize && (
                <div
                  className="w-full max-w-md p-6 bg-white border border-primary/20 rounded-xl shadow-md text-center space-y-4 animate-fade-in"
                  id="calc-result"
                >
                  <div>
                    <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded inline-block">
                      Recommended size
                    </span>
                  </div>
                  <div className="flex justify-center items-baseline space-x-2">
                    <span className="text-5xl font-extrabold font-serif text-primary" id="calc-result-badge">
                      {recommendedSize}
                    </span>
                    <span className="text-xs text-on-surface-variant font-medium">
                      Standard Fit
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Based on your widest finger ({Math.max(...(Object.keys(inputs) as Array<keyof NailInputs>).map((k) => parseFloat(inputs[k]) || 0))}mm), this size provides perfect elegant spacing.
                  </p>
                  
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={applySize}
                      className="w-full flex items-center justify-center space-x-2 py-3 bg-[#536257] text-white text-xs font-bold uppercase tracking-wider rounded hover:opacity-95 hover:scale-[1.01] transition-all cursor-pointer"
                      id="apply-calculated-size-btn"
                    >
                      {selectedGlobalSize === recommendedSize ? (
                        <>
                          <Check className="w-4 h-4 text-white" />
                          <span>Applied to Shop Catalog Matching</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-white-fixed" />
                          <span>Apply Size & Lock Search Selection</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Standard Size Chart Table */}
        <div id="standard-size-table" className="scroll-mt-24">
          <div className="text-center max-w-lg mx-auto mb-8">
            <h3 className="text-xl md:text-2xl font-bold font-serif text-on-surface">Standard size specifications</h3>
            <p className="text-xs text-on-surface-variant uppercase tracking-widest mt-1">
              Refer to our boutique measurement metrics below
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-outline-variant/40 bg-white shadow-xs max-w-4xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse" id="size-chart-table">
                <thead>
                  <tr className="bg-surface border-b border-outline-variant/40">
                    <th className="py-4 px-6 font-bold text-xs tracking-wider uppercase text-on-surface bg-surface-container-low font-sans">
                      Size
                    </th>
                    <th className="py-4 px-4 font-semibold text-xs tracking-wider uppercase text-on-surface font-sans">
                      Thumb
                    </th>
                    <th className="py-4 px-4 font-semibold text-xs tracking-wider uppercase text-on-surface font-sans">
                      Index
                    </th>
                    <th className="py-4 px-4 font-semibold text-xs tracking-wider uppercase text-on-surface font-sans">
                      Middle
                    </th>
                    <th className="py-4 px-4 font-semibold text-xs tracking-wider uppercase text-on-surface font-sans">
                      Ring
                    </th>
                    <th className="py-4 px-4 font-semibold text-xs tracking-wider uppercase text-on-surface font-sans">
                      Pinky
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/30 text-sm">
                  {(Object.keys(SIZE_LABELS) as NailSize[]).map((size) => {
                    const isMatched = recommendedSize === size;
                    return (
                      <tr
                        key={size}
                        className={`transition-all duration-300 ${
                          isMatched
                            ? 'bg-primary/5 font-medium border-l-4 border-l-primary'
                            : 'hover:bg-surface-container-low/50'
                        }`}
                        id={`row-${size}`}
                      >
                        <td className="py-4 px-6 font-extrabold text-primary font-serif">
                          {size}
                        </td>
                        {SIZE_LABELS[size].map((val, idx) => (
                          <td key={idx} className="py-4 px-4 text-on-surface-variant font-mono text-xs">
                            {val}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="max-w-2xl mx-auto mt-6 text-center">
            <p className="text-xs md:text-sm text-on-surface-variant font-serif italic text-center">
              If you fall between sizes, we always recommend sizing up and using a buffer to gently file the edges for a perfect luxury custom fit.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
