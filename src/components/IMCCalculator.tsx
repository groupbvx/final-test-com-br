'use client'

import { useState, FormEvent } from 'react'
import { Calculator, Scale, Ruler, AlertTriangle, CheckCircle, Info } from 'lucide-react'

interface IMCResult {
  value: number
  classification: string
  color: string
  description: string
  recommendations: string[]
}

function calculateIMC(weight: number, height: number): IMCResult {
  const heightInMeters = height / 100
  const imc = weight / (heightInMeters * heightInMeters)
  
  if (imc < 18.5) {
    return {
      value: imc,
      classification: 'Abaixo do peso',
      color: 'text-yellow-500',
      description: 'Seu IMC indica que você está abaixo do peso ideal.',
      recommendations: [
        'Consulte um nutricionista para uma avaliação completa',
        'Aumente a ingestão de alimentos nutritivos',
        'Pratique exercícios de fortalecimento muscular',
      ],
    }
  } else if (imc < 25) {
    return {
      value: imc,
      classification: 'Peso normal',
      color: 'text-primary',
      description: 'Parabéns! Seu IMC está dentro da faixa saudável.',
      recommendations: [
        'Mantenha uma alimentação equilibrada',
        'Continue praticando exercícios regularmente',
        'Faça check-ups periódicos',
      ],
    }
  } else if (imc < 30) {
    return {
      value: imc,
      classification: 'Sobrepeso',
      color: 'text-orange-500',
      description: 'Seu IMC indica sobrepeso. Pequenas mudanças podem ajudar.',
      recommendations: [
        'Reduza o consumo de alimentos processados',
        'Aumente a atividade física diária',
        'Consulte um profissional de saúde',
      ],
    }
  } else if (imc < 35) {
    return {
      value: imc,
      classification: 'Obesidade Grau I',
      color: 'text-red-500',
      description: 'Seu IMC indica obesidade grau I. Procure orientação médica.',
      recommendations: [
        'Consulte um médico endocrinologista',
        'Busque acompanhamento nutricional',
        'Inicie um programa de exercícios supervisionado',
      ],
    }
  } else if (imc < 40) {
    return {
      value: imc,
      classification: 'Obesidade Grau II',
      color: 'text-red-600',
      description: 'Seu IMC indica obesidade grau II. Acompanhamento médico é essencial.',
      recommendations: [
        'Procure acompanhamento médico urgente',
        'Considere tratamento multidisciplinar',
        'Avalie opções de tratamento com especialistas',
      ],
    }
  } else {
    return {
      value: imc,
      classification: 'Obesidade Grau III',
      color: 'text-red-700',
      description: 'Seu IMC indica obesidade mórbida. Busque ajuda médica imediatamente.',
      recommendations: [
        'Procure atendimento médico urgente',
        'Tratamento intensivo multidisciplinar necessário',
        'Avalie todas as opções de tratamento disponíveis',
      ],
    }
  }
}

export default function IMCCalculator() {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [result, setResult] = useState<IMCResult | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    
    const weightNum = parseFloat(weight)
    const heightNum = parseFloat(height)
    
    if (weightNum > 0 && heightNum > 0) {
      const imcResult = calculateIMC(weightNum, heightNum)
      setResult(imcResult)
    }
  }

  const handleReset = () => {
    setWeight('')
    setHeight('')
    setResult(null)
  }

  return (
    <section id="calculadora" className="py-16 bg-gradient-to-b from-background to-primary-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <Calculator className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="section-title">Calculadora de IMC</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Descubra seu Índice de Massa Corporal e receba recomendações personalizadas 
            para manter uma vida saudável.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Form */}
            <div className="card p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="weight" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Scale className="w-4 h-4 text-primary" />
                    Peso (kg)
                  </label>
                  <input
                    type="number"
                    id="weight"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="Ex: 70"
                    min="1"
                    max="500"
                    step="0.1"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="height" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Ruler className="w-4 h-4 text-primary" />
                    Altura (cm)
                  </label>
                  <input
                    type="number"
                    id="height"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="Ex: 170"
                    min="50"
                    max="300"
                    className="input-field"
                    required
                  />
                </div>

                <div className="flex gap-4">
                  <button type="submit" className="btn-primary flex-1">
                    Calcular IMC
                  </button>
                  {result && (
                    <button type="button" onClick={handleReset} className="btn-outline">
                      Limpar
                    </button>
                  )}
                </div>
              </form>

              {/* IMC Table */}
              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-sm text-gray-700 mb-3 flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Tabela de Referência IMC
                </h4>
                <ul className="text-sm space-y-1 text-gray-600">
                  <li className="flex justify-between"><span>Abaixo do peso</span><span>&lt; 18,5</span></li>
                  <li className="flex justify-between text-primary font-medium"><span>Peso normal</span><span>18,5 - 24,9</span></li>
                  <li className="flex justify-between"><span>Sobrepeso</span><span>25 - 29,9</span></li>
                  <li className="flex justify-between"><span>Obesidade I</span><span>30 - 34,9</span></li>
                  <li className="flex justify-between"><span>Obesidade II</span><span>35 - 39,9</span></li>
                  <li className="flex justify-between"><span>Obesidade III</span><span>≥ 40</span></li>
                </ul>
              </div>
            </div>

            {/* Result */}
            <div className="card p-8 flex flex-col justify-center">
              {result ? (
                <div className="text-center animate-fade-in">
                  <div className={`text-6xl font-bold mb-4 ${result.color}`}>
                    {result.value.toFixed(1)}
                  </div>
                  
                  <div className={`text-2xl font-semibold mb-4 ${result.color}`}>
                    {result.classification}
                  </div>
                  
                  <p className="text-gray-600 mb-6">
                    {result.description}
                  </p>

                  <div className="text-left bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                      {result.value >= 18.5 && result.value < 25 ? (
                        <CheckCircle className="w-5 h-5 text-primary" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-orange-500" />
                      )}
                      Recomendações
                    </h4>
                    <ul className="space-y-2">
                      {result.recommendations.map((rec, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-400">
                  <Scale className="w-20 h-20 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">
                    Preencha seus dados para calcular seu IMC
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-gray-500 text-center mt-6">
            * O IMC é uma medida de referência. Para uma avaliação completa da sua saúde, 
            consulte um profissional médico. Este cálculo não considera fatores como massa muscular, 
            idade e distribuição de gordura corporal.
          </p>
        </div>
      </div>
    </section>
  )
}
