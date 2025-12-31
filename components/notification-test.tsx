"use client"

import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { CheckCircle, XCircle, Info, AlertTriangle } from "lucide-react"

export default function NotificationTest() {
  const { toast } = useToast()

  const showSuccessToast = () => {
    toast({
      title: "Sukces!",
      description: "Operacja została wykonana pomyślnie.",
      variant: "default",
    })
  }

  const showErrorToast = () => {
    toast({
      title: "Błąd!",
      description: "Wystąpił problem podczas wykonywania operacji.",
      variant: "destructive",
    })
  }

  const showInfoToast = () => {
    toast({
      title: "Informacja",
      description: "To jest powiadomienie informacyjne dla użytkownika.",
      variant: "default",
    })
  }

  const showWarningToast = () => {
    toast({
      title: "Ostrzeżenie",
      description: "Uwaga! Ta akcja może mieć nieodwracalne skutki.",
      variant: "destructive",
    })
  }

  const showToastWithAction = () => {
    toast({
      title: "Powiadomienie z akcją",
      description: "Kliknij przycisk aby wykonać akcję.",
      action: (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            toast({
              title: "Akcja wykonana!",
              description: "Przycisk został kliknięty.",
            })
          }}
        >
          Wykonaj
        </Button>
      ),
    })
  }

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-[#1B1F3B] mb-2">Test Systemu Powiadomień</h2>
        <p className="text-[#4F4F4F]">Przetestuj różne typy powiadomień toast</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Button
          onClick={showSuccessToast}
          className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
        >
          <CheckCircle className="h-4 w-4" />
          Sukces
        </Button>

        <Button onClick={showErrorToast} className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2">
          <XCircle className="h-4 w-4" />
          Błąd
        </Button>

        <Button onClick={showInfoToast} className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
          <Info className="h-4 w-4" />
          Informacja
        </Button>

        <Button
          onClick={showWarningToast}
          className="bg-orange-600 hover:bg-orange-700 text-white flex items-center gap-2"
        >
          <AlertTriangle className="h-4 w-4" />
          Ostrzeżenie
        </Button>
      </div>

      <div className="pt-4 border-t">
        <Button
          onClick={showToastWithAction}
          className="w-full bg-gradient-to-r from-[#fac92a] to-[#0c79b2] hover:from-[#fac92a]/90 hover:to-[#0c79b2]/90 text-white"
        >
          Toast z akcją
        </Button>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg text-sm text-[#4F4F4F]">
        <h3 className="font-semibold mb-2">Informacje o systemie:</h3>
        <ul className="space-y-1">
          <li>• Maksymalnie 1 toast na raz (TOAST_LIMIT = 1)</li>
          <li>• Auto-dismiss po bardzo długim czasie (1,000,000ms)</li>
          <li>• Responsywne pozycjonowanie (góra na mobile, dół-prawo na desktop)</li>
          <li>• Wsparcie dla wariantów: default i destructive</li>
          <li>• Możliwość dodawania akcji do powiadomień</li>
        </ul>
      </div>
    </div>
  )
}
