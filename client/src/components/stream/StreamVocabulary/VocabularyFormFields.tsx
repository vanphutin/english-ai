import { Sparkles } from "lucide-react";
import { Button } from "../../common";
import type { Vocabulary } from "../../../api/types/vocabulary";

interface FormField {
  name: keyof Vocabulary;
  label: string;
  placeholder: string;
  type?: "input" | "textarea" | "select";
  options?: string[];
}

interface VocabularyFormFieldsProps {
  vocab: Vocabulary;
  setVocab: (vocab: Vocabulary) => void;
  onClear: () => void;
  editingId: string | null;
}

const COMMON_INPUT_CLASSES =
  "w-full px-4 py-3 border border-color rounded-xl bg-surface text-base focus:ring-2 focus:ring-accent focus:border-transparent transition-all";

const inputFields: FormField[] = [
  {
    name: "word_en",
    label: "English Word",
    placeholder: "e.g., serendipity",
  },
  {
    name: "pronunciation",
    label: "Pronunciation",
    placeholder: "/ˌser.ənˈdɪp.ə.ti/",
  },
  // {
  //   name: "pos",
  //   label: "Part of Speech",
  //   type: "select",
  //   placeholder: "",
  //   options: [
  //     "noun",
  //     "verb",
  //     "adjective",
  //     "adverb",
  //     "preposition",
  //     "conjunction",
  //   ],
  // },
  {
    name: "level",
    label: "Level",
    type: "select",
    placeholder: "",
    options: ["A1", "A2", "B1", "B2", "C1", "C2"],
  },
  {
    name: "definition_en",
    label: "English Definition",
    type: "textarea",
    placeholder:
      "The occurrence of events by chance in a happy or beneficial way...",
  },
  {
    name: "definition_vi",
    label: "Vietnamese Definition",
    type: "textarea",
    placeholder: "Sự tình cờ gặp được điều tốt đẹp...",
  },
  {
    name: "example_en",
    label: "English Example",
    type: "textarea",
    placeholder: "It was pure serendipity that we met at the airport.",
  },
  {
    name: "example_vi",
    label: "Vietnamese Example",
    type: "textarea",
    placeholder: "Chúng tôi gặp nhau ở sân bay là một điều tình cờ tuyệt vời.",
  },
  {
    name: "synonyms",
    label: "Synonyms",
    placeholder: "chance, luck, fortune",
  },
  {
    name: "antonyms",
    label: "Antonyms",
    placeholder: "misfortune, bad luck",
  },
];

export const VocabularyFormFields: React.FC<VocabularyFormFieldsProps> = ({
  vocab,
  setVocab,
  onClear,
  editingId,
}) => {
  const getFieldValue = (fieldName: keyof Vocabulary): string => {
    const value = vocab[fieldName];
    return typeof value === "string" || typeof value === "number"
      ? String(value)
      : "";
  };

  const handleInputChange = (fieldName: keyof Vocabulary, value: string) => {
    setVocab({ ...vocab, [fieldName]: value || null });
  };
  const renderField = (field: FormField) => {
    const fieldId = `field-${field.name}`;
    const commonClasses = COMMON_INPUT_CLASSES;

    switch (field.type) {
      case "select":
        return (
          <select
            id={fieldId}
            value={getFieldValue(field.name)}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            className={commonClasses}
          >
            <option value="">Select {field.label}</option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option.toUpperCase()}
              </option>
            ))}
          </select>
        );

      case "textarea":
        return (
          <textarea
            id={fieldId}
            value={getFieldValue(field.name)}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            className={`${commonClasses} resize-none`}
            placeholder={field.placeholder}
            rows={3}
          />
        );

      default:
        return (
          <input
            id={fieldId}
            type="text"
            value={getFieldValue(field.name)}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            className={commonClasses}
            placeholder={field.placeholder}
          />
        );
    }
  };

  return (
    <div className="border-t border-color pt-6">
      <h3 className="text-lg font-semibold text-base mb-4 flex items-center">
        <Sparkles className="w-5 h-5 mr-2 text-accent" />
        {editingId ? "Edit Vocabulary" : "Generated Vocabulary"}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {inputFields.map((field) => (
          <div
            key={field.name}
            className={field.type === "textarea" ? "md:col-span-2" : ""}
          >
            <label
              htmlFor={`field-${field.name}`}
              className="block text-sm font-medium text-base mb-2"
            >
              {field.label}
            </label>
            {renderField(field)}
          </div>
        ))}
      </div>

      <div className="flex gap-3 pt-4 border-t border-color mt-6">
        <Button type="button" variant="secondary" onClick={onClear}>
          Clear
        </Button>
      </div>
    </div>
  );
};
