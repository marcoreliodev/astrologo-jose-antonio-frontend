import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import {
  Mail,
  Lock,
  User,
  Clock,
  CalendarDays,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import { TextField } from './TextField';
import { PhoneField } from './PhoneField';
import { TermsCheckbox } from './TermsCheckbox';
import { CityAutocomplete } from './CityAutocomplete';
import { Button } from './Button';
import { AlertBanner } from './AlertBanner';
import {
  accountStepSchema,
  type AccountStepValues,
} from '../schemas/generate-flow';
import { chartFormSchema, type ChartFormValues } from '../schemas/charts';
import { loginSchema, type LoginFormValues } from '../schemas/auth';
import { register as registerRequest, login } from '../api/auth';
import { createChart, getChart } from '../api/charts';
import { getApiErrorMessage } from '../lib/api-client';
import { useAuth } from '../context/AuthContext';
import type { CityOption, AstralChart } from '../types/charts';

type Step = 'birth' | 'account' | 'login';

export function HeroGenerateFlow({
  onGenerated,
}: {
  onGenerated: (chart: AstralChart) => void;
}) {
  const { isAuthenticated, user, signIn } = useAuth();

  const [step, setStep] = useState<Step>('birth');
  const [apiError, setApiError] = useState<string | null>(null);

  const birthForm = useForm<ChartFormValues>({
    resolver: zodResolver(chartFormSchema),
    defaultValues: {
      name: user?.name ?? '',
      birthDate: '',
      birthTime: '',
      city: '',
      state: '',
      country: '',
    },
  });

  const accountForm = useForm<AccountStepValues>({
    resolver: zodResolver(accountStepSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      acceptedTerms: false,
    },
  });

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const chartMutation = useMutation({
    mutationFn: async (payload: ReturnType<typeof buildChartPayload>) => {
      const created = await createChart(payload);
      try {
        return await getChart(created.id);
      } catch {
        return created;
      }
    },
    onSuccess: (chart) => onGenerated(chart),
    onError: (error) => setApiError(getApiErrorMessage(error)),
  });

  const registerMutation = useMutation({
    mutationFn: (values: AccountStepValues) =>
      registerRequest({ ...values, phone: values.phone ?? '' }),
    onSuccess: async (authResponse) => {
      signIn(authResponse);

      const isBirthDataValid = await birthForm.trigger();
      if (isBirthDataValid) {
        chartMutation.mutate(buildChartPayload(birthForm.getValues()));
      } else {
        setStep('birth');
      }
    },
    onError: (error) => setApiError(getApiErrorMessage(error)),
  });

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: async (authResponse) => {
      signIn(authResponse);

      const isBirthDataValid = await birthForm.trigger();
      if (isBirthDataValid) {
        chartMutation.mutate(buildChartPayload(birthForm.getValues()));
      } else {
        setStep('birth');
      }
    },
    onError: (error) => setApiError(getApiErrorMessage(error)),
  });

  const cityValue = birthForm.watch('city');

  const onBirthSubmit = (values: ChartFormValues) => {
    setApiError(null);

    if (isAuthenticated) {
      chartMutation.mutate(buildChartPayload(values));
      return;
    }

    accountForm.setValue('name', values.name);
    setStep('account');
  };

  const onAccountSubmit = (values: AccountStepValues) => {
    setApiError(null);
    registerMutation.mutate(values);
  };

  const onLoginSubmit = (values: LoginFormValues) => {
    setApiError(null);
    loginMutation.mutate(values);
  };

  const goToLogin = () => {
    setApiError(null);
    setStep('login');
  };

  const onCitySelect = (city: CityOption) => {
    birthForm.setValue('city', city.city, { shouldValidate: true });
    birthForm.setValue('state', city.state, { shouldValidate: true });
    birthForm.setValue('country', city.country, { shouldValidate: true });
    birthForm.setValue('lat', city.lat, { shouldValidate: true });
    birthForm.setValue('lon', city.lon, { shouldValidate: true });
  };

  const onCityClear = () => {
    birthForm.setValue('city', '', { shouldValidate: false });
    birthForm.setValue('state', '', { shouldValidate: false });
    birthForm.setValue('country', '', { shouldValidate: false });
    birthForm.resetField('lat');
    birthForm.resetField('lon');
  };

  const isGeneratingChart = chartMutation.isPending;

  const headerCopy: Record<Step, { eyebrow: string; title: string }> = {
    birth: { eyebrow: 'Passo 1 de 2', title: 'Faça seu mapa astral gratuito' },
    account: { eyebrow: 'Passo 2 de 2', title: 'Crie sua conta gratuita' },
    login: { eyebrow: 'Já tem cadastro', title: 'Entre na sua conta' },
  };

  return (
    <div
      className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl"
      style={{ animation: 'rise-fade 0.35s ease-out' }}
    >
      <div className="border-b border-line px-6 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
          {headerCopy[step].eyebrow}
        </p>
        <h2 className="font-display text-lg font-semibold text-noturno">
          {headerCopy[step].title}
        </h2>
      </div>

      {step !== 'login' && (
        <div className="flex gap-1.5 px-6 pt-4">
          <span className="h-1 flex-1 rounded-full bg-bronze" />
          <span
            className={`h-1 flex-1 rounded-full ${
              step === 'account' ? 'bg-bronze' : 'bg-line'
            }`}
          />
        </div>
      )}

      <div className="max-h-[70vh] overflow-y-auto px-5 py-6">
        {apiError && (
          <div className="mb-4">
            <AlertBanner message={apiError} />
          </div>
        )}

        {step === 'birth' && (
          <form
            onSubmit={birthForm.handleSubmit(onBirthSubmit)}
            className="flex flex-col gap-5"
            noValidate
          >
            <p className="text-sm text-ink-soft">
              Esses dados calculam as posições exatas dos planetas no instante
              do nascimento.
            </p>

            <TextField
              label="Nome completo"
              placeholder="Nome de quem vai receber o mapa"
              icon={<User size={18} />}
              error={birthForm.formState.errors.name?.message}
              {...birthForm.register('name')}
            />

            <CityAutocomplete
              value={cityValue}
              onSelect={onCitySelect}
              onClear={onCityClear}
              error={birthForm.formState.errors.city?.message}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                label="Data de nascimento"
                type="date"
                icon={<CalendarDays size={18} />}
                error={birthForm.formState.errors.birthDate?.message}
                {...birthForm.register('birthDate')}
              />

              <TextField
                label="Horário de nascimento"
                type="time"
                icon={<Clock size={18} />}
                error={birthForm.formState.errors.birthTime?.message}
                {...birthForm.register('birthTime')}
              />
            </div>

            <Button
              type="submit"
              isLoading={isAuthenticated && isGeneratingChart}
              className="mt-1 w-full cursor-pointer"
            >
              <Sparkles size={18} />
              {isAuthenticated ? 'Gerar meu mapa astral' : 'Cadastrar'}
            </Button>

            {!isAuthenticated && (
              <p className="text-center text-sm text-ink-soft">
                Já tem um cadastro?{' '}
                <button
                  type="button"
                  onClick={goToLogin}
                  className="cursor-pointer font-semibold text-bronze hover:underline"
                >
                  Faça login
                </button>
              </p>
            )}
          </form>
        )}

        {step === 'account' && (
          <form
            onSubmit={accountForm.handleSubmit(onAccountSubmit)}
            className="flex flex-col gap-5"
            noValidate
          >
            <p className="text-sm text-ink-soft">
              Falta pouco! Crie sua conta gratuita para ver o mapa de{' '}
              <span className="font-semibold text-noturno">
                {birthForm.getValues('name')}
              </span>
              .
            </p>

            <TextField
              label="Nome completo"
              autoComplete="name"
              placeholder="Maria da Silva"
              icon={<User size={18} />}
              error={accountForm.formState.errors.name?.message}
              {...accountForm.register('name')}
            />

            <TextField
              label="E-mail"
              type="email"
              autoComplete="email"
              placeholder="seu@email.com"
              icon={<Mail size={18} />}
              error={accountForm.formState.errors.email?.message}
              {...accountForm.register('email')}
            />

            <TextField
              label="Senha"
              type="password"
              autoComplete="new-password"
              placeholder="Mínimo 6 caracteres"
              icon={<Lock size={18} />}
              error={accountForm.formState.errors.password?.message}
              {...accountForm.register('password')}
            />

            <PhoneField
              control={accountForm.control}
              name="phone"
              label="Telefone (opcional)"
              error={accountForm.formState.errors.phone?.message}
            />

            <TermsCheckbox
              control={accountForm.control}
              name="acceptedTerms"
              error={accountForm.formState.errors.acceptedTerms?.message}
            />

            <div className="mt-1 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep('birth')}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-line px-4 py-3.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-noturno/5"
              >
                <ArrowLeft size={16} />
                Voltar
              </button>
              <Button
                type="submit"
                isLoading={registerMutation.isPending || isGeneratingChart}
                className="w-full flex-1"
              >
                Cadastrar e ver meu mapa
                <Sparkles size={18} />
              </Button>
            </div>

            <p className="text-center text-sm text-ink-soft">
              Já tem um cadastro?{' '}
              <button
                type="button"
                onClick={goToLogin}
                className="font-semibold text-bronze hover:underline"
              >
                Faça login
              </button>
            </p>
          </form>
        )}

        {step === 'login' && (
          <form
            onSubmit={loginForm.handleSubmit(onLoginSubmit)}
            className="flex flex-col gap-5"
            noValidate
          >
            <p className="text-sm text-ink-soft">
              Entre na sua conta para ver o mapa de{' '}
              <span className="font-semibold text-noturno">
                {birthForm.getValues('name') || 'quem você preencheu'}
              </span>
              .
            </p>

            <TextField
              label="E-mail"
              type="email"
              autoComplete="email"
              placeholder="seu@email.com"
              icon={<Mail size={18} />}
              error={loginForm.formState.errors.email?.message}
              {...loginForm.register('email')}
            />

            <TextField
              label="Senha"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              icon={<Lock size={18} />}
              error={loginForm.formState.errors.password?.message}
              {...loginForm.register('password')}
            />

            <div className="mt-1 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep('birth')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line px-4 py-3.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-noturno/5"
              >
                <ArrowLeft size={16} />
                Voltar
              </button>
              <Button
                type="submit"
                isLoading={
                  loginForm.formState.isSubmitting ||
                  loginMutation.isPending ||
                  isGeneratingChart
                }
                className="w-full flex-1"
              >
                Entrar e ver meu mapa
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function buildChartPayload(values: ChartFormValues) {
  const [year, month, day] = values.birthDate.split('-').map(Number);
  const [hour, min] = values.birthTime.split(':').map(Number);

  return {
    name: values.name,
    birthDay: day,
    birthMonth: month,
    birthYear: year,
    birthHour: hour,
    birthMin: min,
    lat: values.lat,
    lon: values.lon,
    city: values.city,
    state: values.state,
    country: values.country,
  };
}
