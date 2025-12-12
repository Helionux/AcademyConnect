import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GraduationCap, Mail, Lock, User, Calendar, Building2, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { faculties, departments, filieres, levels } from '@/lib/mock-data';

const Signup = () => {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signUp, user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    matricule: '',
    dateOfBirth: '',
    university: '',
    facultyId: '',
    departmentId: '',
    filiereId: '',
    level: '',
    yearEntry: '',
  });

  useEffect(() => {
    if (user) {
      navigate('/feed');
    }
  }, [user, navigate]);

  const updateForm = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const filteredDepartments = formData.facultyId
    ? departments.filter(d => d.facultyId === formData.facultyId)
    : [];

  const filteredFilieres = formData.departmentId
    ? filieres.filter(f => f.departmentId === formData.departmentId)
    : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step === 1) {
      if (formData.password !== formData.confirmPassword) {
        toast.error('Les mots de passe ne correspondent pas');
        return;
      }
      if (formData.password.length < 6) {
        toast.error('Le mot de passe doit contenir au moins 6 caractères');
        return;
      }
      setStep(2);
      return;
    }

    setIsLoading(true);
    const { error } = await signUp(formData.email, formData.password, formData.fullName);
    
    if (error) {
      toast.error(error.message.includes('already registered') 
        ? 'Cet email est déjà utilisé' 
        : error.message);
      setIsLoading(false);
    } else {
      toast.success('Compte créé avec succès!');
      navigate('/feed');
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
        <div className="w-full max-w-lg py-8">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="p-2 rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="font-serif text-xl font-semibold text-foreground">
              Academic<span className="text-secondary">Connect</span>
            </span>
          </Link>

          <h1 className="font-serif text-3xl font-bold text-foreground mb-2">
            Créer votre compte
          </h1>
          <p className="text-muted-foreground mb-2">
            {step === 1 ? 'Commencez avec vos informations personnelles' : 'Complétez votre profil académique'}
          </p>

          <div className="flex items-center gap-2 mb-8">
            <div className={`flex-1 h-2 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`flex-1 h-2 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {step === 1 ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="fullName">Nom complet</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input id="fullName" placeholder="Jean-Pierre Mbarga" value={formData.fullName} onChange={(e) => updateForm('fullName', e.target.value)} className="pl-10" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Adresse email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="vous@universite.edu" value={formData.email} onChange={(e) => updateForm('email', e.target.value)} className="pl-10" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Mot de passe</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={formData.password} onChange={(e) => updateForm('password', e.target.value)} className="pl-10" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirmer</Label>
                    <div className="relative">
                      <Input id="confirmPassword" type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={formData.confirmPassword} onChange={(e) => updateForm('confirmPassword', e.target.value)} className="pr-10" required />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date de naissance</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input id="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={(e) => updateForm('dateOfBirth', e.target.value)} className="pl-10" required />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <Label htmlFor="matricule">Numéro matricule</Label>
                  <Input id="matricule" placeholder="22CS0001" value={formData.matricule} onChange={(e) => updateForm('matricule', e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="university">Université</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input id="university" placeholder="Université de Yaoundé I" value={formData.university} onChange={(e) => updateForm('university', e.target.value)} className="pl-10" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Faculté</Label>
                    <Select value={formData.facultyId} onValueChange={(value) => { updateForm('facultyId', value); updateForm('departmentId', ''); updateForm('filiereId', ''); }}>
                      <SelectTrigger><SelectValue placeholder="Choisir" /></SelectTrigger>
                      <SelectContent>{faculties.map(f => (<SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>))}</SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Département</Label>
                    <Select value={formData.departmentId} onValueChange={(value) => { updateForm('departmentId', value); updateForm('filiereId', ''); }} disabled={!formData.facultyId}>
                      <SelectTrigger><SelectValue placeholder="Choisir" /></SelectTrigger>
                      <SelectContent>{filteredDepartments.map(d => (<SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>))}</SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Filière</Label>
                    <Select value={formData.filiereId} onValueChange={(value) => updateForm('filiereId', value)} disabled={!formData.departmentId}>
                      <SelectTrigger><SelectValue placeholder="Choisir" /></SelectTrigger>
                      <SelectContent>{filteredFilieres.map(f => (<SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>))}</SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Niveau</Label>
                    <Select value={formData.level} onValueChange={(value) => updateForm('level', value)}>
                      <SelectTrigger><SelectValue placeholder="Choisir" /></SelectTrigger>
                      <SelectContent>{levels.map(l => (<SelectItem key={l.id} value={l.code}>{l.name}</SelectItem>))}</SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Année d'entrée</Label>
                  <Select value={formData.yearEntry} onValueChange={(value) => updateForm('yearEntry', value)}>
                    <SelectTrigger><SelectValue placeholder="Choisir" /></SelectTrigger>
                    <SelectContent>{[2024, 2023, 2022, 2021, 2020, 2019].map(year => (<SelectItem key={year} value={year.toString()}>{year}</SelectItem>))}</SelectContent>
                  </Select>
                </div>
              </>
            )}
            <div className="flex gap-4 pt-4">
              {step === 2 && (<Button type="button" variant="outline" className="flex-1" onClick={() => setStep(1)}>Retour</Button>)}
              <Button type="submit" className="flex-1" size="lg" disabled={isLoading}>
                {isLoading ? (<div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />) : step === 1 ? (<>Continuer<ArrowRight className="w-5 h-5 ml-2" /></>) : ("Créer le compte")}
              </Button>
            </div>
          </form>
          <p className="mt-8 text-center text-muted-foreground">Déjà un compte?{' '}<Link to="/login" className="text-primary font-medium hover:underline">Se connecter</Link></p>
        </div>
      </div>
      <div className="hidden lg:flex flex-1 gradient-hero items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="w-20 h-20 mx-auto mb-8 rounded-2xl gradient-accent flex items-center justify-center shadow-glow"><GraduationCap className="w-10 h-10 text-secondary-foreground" /></div>
          <h2 className="font-serif text-3xl font-bold text-primary-foreground mb-4">Rejoignez la communauté académique</h2>
          <p className="text-primary-foreground/80">Créez votre profil et connectez-vous avec des étudiants de tout le pays.</p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
