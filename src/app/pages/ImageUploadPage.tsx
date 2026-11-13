import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Image as ImageIcon, X, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export function ImageUploadPage() {
  const navigate = useNavigate();
  const [images, setImages] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [damageResults, setDamageResults] = useState<any>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file));
      setImages([...images, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalysisComplete(true);
      setDamageResults({
        totalDamage: 15,
        damages: [
          { type: 'Scratch', location: 'Front Bumper', severity: 'Minor' },
          { type: 'Dent', location: 'Right Door', severity: 'Moderate' },
        ],
      });
    }, 3000);
  };

  const handleContinue = () => {
    navigate('/prediction-result');
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Upload Car Images</h1>
          <p className="text-muted-foreground">
            Our AI will analyze images to detect damages and improve price accuracy
          </p>
        </div>

        <div className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-8 shadow-xl">
          <div className="mb-8">
            <label
              htmlFor="file-upload"
              className="relative block cursor-pointer"
            >
              <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary/50 transition-all group">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Drop images here or click to upload</h3>
                <p className="text-sm text-muted-foreground">
                  Upload multiple images from different angles (Front, Back, Sides, Interior)
                </p>
                <p className="text-xs text-muted-foreground mt-2">PNG, JPG up to 10MB each</p>
              </div>
              <input
                id="file-upload"
                type="file"
                className="hidden"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
              />
            </label>
          </div>

          {images.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-primary" />
                Uploaded Images ({images.length})
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative group"
                  >
                    <img
                      src={image}
                      alt={`Car ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg border border-border"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-destructive text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {analyzing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-xl bg-primary/10 border border-primary/30 mb-8"
            >
              <div className="flex items-center gap-3">
                <Loader2 className="w-6 h-6 text-primary animate-spin" />
                <div>
                  <h3 className="font-semibold text-primary">Analyzing Images...</h3>
                  <p className="text-sm text-muted-foreground">
                    AI is detecting damages and assessing condition
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {analysisComplete && damageResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 space-y-4"
            >
              <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30">
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2 className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">Analysis Complete</h3>
                    <p className="text-sm text-muted-foreground">
                      Damage detection completed successfully
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div className="p-4 rounded-lg bg-card/50">
                    <p className="text-sm text-muted-foreground mb-1">Total Damage Score</p>
                    <p className="text-3xl font-bold text-primary">{damageResults.totalDamage}%</p>
                  </div>
                  <div className="p-4 rounded-lg bg-card/50">
                    <p className="text-sm text-muted-foreground mb-1">Damages Detected</p>
                    <p className="text-3xl font-bold text-accent">{damageResults.damages.length}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-card border border-border">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-accent" />
                  Detected Damages
                </h4>
                <div className="space-y-3">
                  {damageResults.damages.map((damage: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted"
                    >
                      <div>
                        <p className="font-medium">{damage.type}</p>
                        <p className="text-sm text-muted-foreground">{damage.location}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          damage.severity === 'Minor'
                            ? 'bg-yellow-500/20 text-yellow-500'
                            : 'bg-orange-500/20 text-orange-500'
                        }`}
                      >
                        {damage.severity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          <div className="flex items-center justify-between pt-6 border-t border-border">
            {images.length > 0 && !analysisComplete && !analyzing && (
              <button
                onClick={handleAnalyze}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:shadow-primary/50 transition-all"
              >
                Analyze Images with AI
              </button>
            )}
            {analysisComplete && (
              <div className="w-full flex gap-4">
                <button
                  onClick={() => {
                    setAnalysisComplete(false);
                    setImages([]);
                  }}
                  className="flex-1 py-3 rounded-lg border border-border hover:bg-muted transition-all"
                >
                  Re-upload Images
                </button>
                <button
                  onClick={handleContinue}
                  className="flex-1 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:shadow-primary/50 transition-all"
                >
                  Continue to Results
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 p-6 rounded-xl bg-card/50 backdrop-blur-xl border border-border">
          <h3 className="font-semibold mb-3">Tips for better results</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              Take photos in good lighting conditions
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              Capture all four sides and any visible damages
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              Include interior shots for comprehensive analysis
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              Ensure images are clear and not blurry
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
