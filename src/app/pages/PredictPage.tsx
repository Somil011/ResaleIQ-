import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, Fuel, Calendar, MapPin, Gauge, ChevronRight, ChevronLeft, CheckCircle, AlertCircle, IndianRupee, Upload, X, ImageIcon, Camera, Eye, ZoomIn, ShieldAlert, Lightbulb, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import api from '../api/axios';
import axios from 'axios';

export function PredictPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    year: '',
    km_driven: '',
    fuel: '',
    seller_type: '',
    transmission: '',
    owner: '',
    mileage: '',
    engine: '',
    max_power: '',
    seats: ''
  });

  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [predictedPrice, setPredictedPrice] = useState<number | null>(null);
  const [damageScore, setDamageScore] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const addImages = useCallback((files: FileList | null) => {
    if (!files) return;
    const valid = Array.from(files).filter(f =>
      ['image/jpeg', 'image/png', 'image/jpg'].includes(f.type)
    );
    const invalid = Array.from(files).filter(f =>
      !['image/jpeg', 'image/png', 'image/jpg'].includes(f.type)
    );
    if (invalid.length > 0) {
      setError(`Unsupported file type. Only JPG, PNG, and JPEG are allowed.`);
    }
    setImages(prev => {
      const remaining = 5 - prev.length;
      return [...prev, ...valid.slice(0, remaining)];
    });
    valid.slice(0, 5).forEach(f => {
      const reader = new FileReader();
      reader.onload = (e) => setImagePreviews(prev => {
        if (prev.length >= 5) return prev;
        return [...prev, e.target?.result as string];
      });
      reader.readAsDataURL(f);
    });
  }, []);

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    addImages(e.dataTransfer.files);
  }, [addImages]);

  const fuelTypes = ['Petrol', 'Diesel', 'CNG', 'LPG', 'Electric'];
  const sellerTypes = ['Individual', 'Dealer', 'Trustmark Dealer'];
  const transmissionTypes = ['Manual', 'Automatic'];
  const ownerTypes = ['First Owner', 'Second Owner', 'Third Owner', 'Fourth & Above Owner', 'Test Drive Car'];

  const handleSubmitPrediction = async () => {
    setError(null);
    setIsSubmitting(true);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('You must be logged in to list a car.');
        setIsSubmitting(false);
        return;
      }

      const multipart = new FormData();
      multipart.append('name', formData.name);
      multipart.append('year', formData.year);
      multipart.append('km_driven', formData.km_driven);
      multipart.append('fuel', formData.fuel);
      multipart.append('seller_type', formData.seller_type);
      multipart.append('transmission', formData.transmission);
      multipart.append('owner', formData.owner);
      multipart.append('mileage', formData.mileage);
      multipart.append('engine', formData.engine);
      multipart.append('max_power', formData.max_power);
      multipart.append('seats', formData.seats);
      if (images.length > 0) {
        images.forEach((img) => {
          multipart.append('images', img);
        });
      }

      const response = await api.post('/cars/predict-and-list', multipart);

      setPredictedPrice(response.data.predicted_price);
      setDamageScore(response.data.damage_score);
      setSuccess('Your car has been listed successfully');
      setStep(6); // Step 6 shows results
    } catch (err: any) {
      if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else {
        setError('Failed to predict and list car.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else if (step === 4) {
      setStep(5);
    } else if (step === 5) {
      if (images.length === 0) {
        setError('Please upload at least one car image.');
        return;
      }
      setError(null);
      handleSubmitPrediction();
    }
  };

  const handlePrevious = () => {
    if (step > 1 && step < 6) setStep(step - 1);
  };

  const totalSteps = 5;
  const progress = (Math.min(step, totalSteps) / totalSteps) * 100;

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-center">Car Price Prediction</h1>
          <p className="text-muted-foreground text-center mb-8">
            Fill in your car details to get an accurate price prediction
          </p>

          <div className="relative mb-8">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="flex justify-between mt-2 text-sm text-muted-foreground">
              <span>Step {step} of {totalSteps}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
          </div>
        </div>

        <div className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-8 shadow-xl">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <Car className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold">Basic Details</h2>
                    <p className="text-sm text-muted-foreground">Tell us about your car</p>
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Car Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="e.g., Maruti Swift Dzire VDI"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm">Year of Manufacture</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="number"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 bg-input-background rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="e.g., 2014"
                      min="1990"
                      max="2026"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <Fuel className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold">Fuel & Usage</h2>
                    <p className="text-sm text-muted-foreground">Fuel type and distance driven</p>
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Kilometers Driven</label>
                  <div className="relative">
                    <Gauge className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="number"
                      value={formData.km_driven}
                      onChange={(e) => setFormData({ ...formData, km_driven: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 bg-input-background rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="145500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Fuel Type</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {fuelTypes.map((fuel) => (
                      <button
                        key={fuel}
                        type="button"
                        onClick={() => setFormData({ ...formData, fuel: fuel })}
                        className={`px-4 py-3 rounded-lg border transition-all ${
                          formData.fuel === fuel
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        {fuel}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Owner</label>
                  <select
                    value={formData.owner}
                    onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                    className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    <option value="">Select Owner</option>
                    {ownerTypes.map((owner) => (
                      <option key={owner} value={owner}>
                        {owner}
                      </option>
                    ))}
                  </select>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <Gauge className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold">Specifications</h2>
                    <p className="text-sm text-muted-foreground">Technical details of your car</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2 text-sm">Mileage (kmpl)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.mileage}
                      onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="e.g., 23.4"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm">Engine (CC)</label>
                    <input
                      type="number"
                      value={formData.engine}
                      onChange={(e) => setFormData({ ...formData, engine: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="e.g., 1248"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm">Max Power (bhp)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.max_power}
                      onChange={(e) => setFormData({ ...formData, max_power: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="e.g., 74"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm">Seats</label>
                    <input
                      type="number"
                      value={formData.seats}
                      onChange={(e) => setFormData({ ...formData, seats: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="e.g., 5"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold">Seller Info</h2>
                    <p className="text-sm text-muted-foreground">A bit more about the sale</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2 text-sm">Seller Type</label>
                    <select
                      value={formData.seller_type}
                      onChange={(e) => setFormData({ ...formData, seller_type: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      <option value="">Select Seller Type</option>
                      {sellerTypes.map((seller) => (
                        <option key={seller} value={seller}>
                          {seller}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block mb-2 text-sm">Transmission</label>
                    <div className="grid grid-cols-2 gap-3">
                      {transmissionTypes.map((trans) => (
                        <button
                          key={trans}
                          type="button"
                          onClick={() => setFormData({ ...formData, transmission: trans })}
                          className={`px-4 py-3 rounded-lg border transition-all ${
                            formData.transmission === trans
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          {trans}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30">
                  <h3 className="font-semibold mb-4">Summary</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Name</p>
                      <p className="font-medium">{formData.name || '-'}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Year</p>
                      <p className="font-medium">{formData.year || '-'}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">KM Driven</p>
                      <p className="font-medium">{formData.km_driven || '-'}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Fuel</p>
                      <p className="font-medium">{formData.fuel || '-'}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Transmission</p>
                      <p className="font-medium">{formData.transmission || '-'}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Owner</p>
                      <p className="font-medium">{formData.owner || '-'}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <ImageIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold">Upload Car Images</h2>
                    <p className="text-sm text-muted-foreground">AI analyses damage, paint quality &amp; condition from photos</p>
                  </div>
                </div>

                {/* AI Note Banner */}
                <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30">
                  <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-primary">Better images = better price prediction</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Our CNN model evaluates dents, scratches, paint fading &amp; overall condition to generate an accurate damage score.</p>
                  </div>
                </div>

                {/* Guidelines Card */}
                <div className="rounded-xl border border-border bg-card/60 p-5">
                  <p className="text-sm font-semibold mb-4 flex items-center gap-2">
                    <Info className="w-4 h-4 text-primary" />
                    Upload Clear Car Images for Accurate Prediction
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Step 1 */}
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/40">
                      <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                        <Camera className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold">Multiple Angles</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Upload clear images from multiple angles of your car</p>
                      </div>
                    </div>
                    {/* Step 2 */}
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/40">
                      <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                        <Car className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold">All Sides</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Include front, back, and both side views</p>
                      </div>
                    </div>
                    {/* Step 3 */}
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                      <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                        <ZoomIn className="w-4 h-4 text-yellow-500" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-yellow-600 dark:text-yellow-400">Show Damage Clearly</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Dents, scratches, or damage must be visible &amp; in focus</p>
                      </div>
                    </div>
                    {/* Step 4 */}
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                      <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                        <Eye className="w-4 h-4 text-yellow-500" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-yellow-600 dark:text-yellow-400">Good Lighting</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Avoid blurry, dark, or overexposed images</p>
                      </div>
                    </div>
                    {/* Step 5 */}
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20 sm:col-span-2">
                      <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0">
                        <ShieldAlert className="w-4 h-4 text-red-500" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-red-500">Car Images Only</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Do not upload irrelevant images. Only photos of the actual car are accepted by the model.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Upload Zone */}
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => images.length < 5 && fileInputRef.current?.click()}
                  className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                    images.length >= 5
                      ? 'border-border opacity-50 cursor-not-allowed'
                      : isDragging
                        ? 'border-primary bg-primary/10 scale-[1.01] cursor-pointer'
                        : 'border-border hover:border-primary/60 hover:bg-primary/5 cursor-pointer'
                  }`}
                >
                  <Upload className="w-9 h-9 mx-auto mb-3 text-primary opacity-70" />
                  <p className="font-medium text-sm">
                    {images.length >= 5 ? 'Maximum 5 images reached' : 'Drag & drop images here'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {images.length < 5
                      ? `or click to browse — JPG, PNG, JPEG · ${images.length}/5 uploaded`
                      : 'Remove an image below to add a different one'}
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/jpg"
                    multiple
                    className="hidden"
                    onChange={(e) => { setError(null); addImages(e.target.files); }}
                  />
                </div>

                {/* Image Previews */}
                {imagePreviews.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {imagePreviews.map((src, i) => (
                      <div key={i} className="relative group rounded-xl overflow-hidden border border-border aspect-video bg-muted">
                        <img src={src} alt={`preview-${i}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all" />
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); removeImage(i); }}
                          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                        <div className="absolute bottom-0 left-0 right-0 px-2 py-1 bg-black/50 text-[10px] text-white/80 truncate">{images[i]?.name}</div>
                      </div>
                    ))}
                    {images.length < 5 && (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="aspect-video border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-primary/60 hover:bg-primary/5 transition-all"
                      >
                        <Upload className="w-5 h-5 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Add more</span>
                        <span className="text-[10px] text-muted-foreground/60">{5 - images.length} slots left</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Error */}
                {error && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-sm">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Counter */}
                <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
                  <span>{images.length} / 5 images selected</span>
                  <span className={images.length === 0 ? 'text-red-400' : 'text-green-400'}>
                    {images.length === 0 ? '⚠ At least 1 image required' : '✓ Ready to submit'}
                  </span>
                </div>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div
                key="step6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                {success && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-500 mb-4">
                    <CheckCircle className="w-5 h-5" />
                    <span>{success}</span>
                  </div>
                )}
                {error && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 mb-4">
                    <AlertCircle className="w-5 h-5" />
                    <span>{error}</span>
                  </div>
                )}

                {predictedPrice && (
                  <>
                    <h2 className="text-3xl font-bold">AI Predicted Price</h2>
                    <p className="text-muted-foreground">Based on your car details</p>
                                    <div className="flex items-center justify-center gap-2 py-8">
                      <IndianRupee className="w-12 h-12 text-primary" />
                      <h3 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                        {(predictedPrice / 1000).toFixed(0)}K
                      </h3>
                    </div>
                    {damageScore !== null && (
                      <div className="mb-6 p-5 rounded-xl border border-border bg-card/45 max-w-md mx-auto space-y-3 text-left shadow-inner">
                        <div className="flex items-center gap-2 border-b border-border pb-2.5">
                          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                          <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">AI Damage Assessment</h4>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Damage Score:</span>
                          <span className="font-bold text-base">{Math.round(damageScore * 100)}%</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Condition Level:</span>
                          <span className={`font-semibold px-2.5 py-0.5 rounded-full text-xs border ${
                            damageScore <= 0.2
                              ? 'bg-green-500/10 text-green-500 border-green-500/20'
                              : damageScore >= 0.8
                                ? 'bg-red-500/10 text-red-500 border-red-500/20'
                                : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                          }`}>
                            {damageScore <= 0.2 ? 'Low Damage' : damageScore >= 0.8 ? 'High Damage' : 'Medium Damage'}
                          </span>
                        </div>
                      </div>
                    )}
                    <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 max-w-md mx-auto">
                      <p className="text-sm text-primary">
                        Your car has been automatically listed on the marketplace at this exact price.
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            {step < 6 && (
              <>
                <button
                  onClick={handlePrevious}
                  disabled={step === 1 || isSubmitting}
                  className="px-6 py-3 rounded-lg border border-border hover:bg-muted transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Previous
                </button>
                <button
                  onClick={handleNext}
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? 'Processing...' : step === 5 ? 'Predict & List Car' : 'Next'}
                  {!isSubmitting && <ChevronRight className="w-5 h-5" />}
                </button>
              </>
            )}
            {step === 6 && (
              <button
                onClick={() => navigate('/marketplace')}
                className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center justify-center gap-2"
              >
                View Marketplace
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
