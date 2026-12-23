import { Search } from "lucide-react";
import {
  useState,
  useRef,
  type ChangeEvent,
  type KeyboardEvent,
  type SubmitEvent,
  type FocusEvent,
  useMemo,
} from "react";
import styles from "./SearchItems.module.css";
import { parseCurrentInput } from "./parser/parseCurrentInput";
import {
  shouldCommitInput,
  prepareMasterData,
  insertMetadataToken,
  clipMetadataInput,
  deserializeSearchState,
  type SearchState,
} from "./searchItemsUtils";
import SearchChip from "./SearchChip";
import {
  findSuggestions,
  type Suggestion,
} from "./suggestions/findSuggestions";
import { useSearchParams } from "react-router-dom";
import type { MasterData } from "../../../master-data/constants";
import { parseSearchPayload, type SearchPayload } from "./searchSchema";

const EMPTY_STATE: SearchState = {
  tokens: [],
  currentInput: "",
};
export default function SearchItems({
  masterData,
}: {
  masterData: MasterData;
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const preparedMasterData = useMemo(
    () => prepareMasterData(masterData),
    [masterData],
  );

  const [searchState, setSearchState] = useState<SearchState>(() => {
    const searchPayload = parseSearchPayload(searchParams);

    return searchPayload
      ? deserializeSearchState(searchPayload, preparedMasterData)
      : EMPTY_STATE;
  });

  const { tokens: currentTokens, currentInput } = searchState;

  const [showRemovalHint, setShowRemovalHint] = useState(false);

  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);

  const updateSuggestions = (suggestions: Suggestion[]): void => {
    setSuggestions(suggestions);
    setActiveSuggestionIndex(-1);
  };

  const inputRef = useRef<HTMLInputElement>(null);

  const handleCurrentInput = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;

    if (currentInput !== "" && value === "") {
      setShowRemovalHint(true);
      setTimeout(() => setShowRemovalHint(false), 300);
    }

    const foundSuggestions = findSuggestions(
      value,
      preparedMasterData,
      currentTokens,
    );

    updateSuggestions(foundSuggestions);

    if (shouldCommitInput(value)) {
      const { currentInput, tokens } = parseCurrentInput(
        value,
        currentTokens,
        preparedMasterData,
      );

      setSearchState((prev) => ({
        ...prev,
        tokens,
        currentInput,
      }));
    } else {
      setSearchState((prev) => ({
        ...prev,
        currentInput: value,
      }));
    }
  };

  const removeTokenById = (tokenId: string) =>
    setSearchState((prev) => ({
      ...prev,
      tokens: prev.tokens.filter((token) => token.id !== tokenId),
    }));

  const removeLastToken = () =>
    setSearchState((prev) => ({
      ...prev,
      tokens: prev.tokens.slice(0, -1),
    }));

  const handleBackspaceRemoval = (event: KeyboardEvent<HTMLInputElement>) => {
    if (
      currentInput === "" &&
      event.code === "Backspace" &&
      !event.repeat &&
      currentTokens.length > 0
    ) {
      removeLastToken();
    }
  };

  const handleSuggestionClick = (suggestion: Suggestion) => {
    const { field, value, candidateSequence } = suggestion;

    setSearchState((prev) => ({
      ...prev,
      tokens: insertMetadataToken(prev.tokens, field, value),
      currentInput: clipMetadataInput(
        prev.currentInput,
        prev.currentInput.length - candidateSequence.length,
        candidateSequence.length,
      ),
    }));

    updateSuggestions([]);

    inputRef.current?.focus();
  };

  const handleSuggestionNavigation = (
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Enter" && suggestions.length > 0) {
      event.preventDefault();

      const selectedSuggestion = suggestions[activeSuggestionIndex];

      if (selectedSuggestion) {
        handleSuggestionClick(selectedSuggestion);
      }
      return;
    }

    if (event.key === "Escape" && suggestions.length > 0) {
      updateSuggestions([]);
      return;
    }

    if (suggestions.length === 0) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (activeSuggestionIndex < suggestions.length - 1) {
          setActiveSuggestionIndex((prev) => prev + 1);
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (activeSuggestionIndex > 0) {
          setActiveSuggestionIndex((prev) => prev - 1);
        }
        break;
    }
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const keywords = currentInput.split(/[\s,;]/).filter(Boolean);

    const searchPayload: SearchPayload = {
      hardFilters: searchState.tokens.map((token) => {
        if (token.type === "primitive")
          return {
            type: "primitive",
            field: token.field,
            value: token.value,
            operator: token.operator,
          };
        return {
          type: "masterData",
          field: token.field,
          value: token.value,
        };
      }),
      keywords,
    };

    if (
      searchPayload.keywords.length > 0 ||
      searchPayload.hardFilters.length > 0
    ) {
      setSearchParams({
        search: JSON.stringify(searchPayload),
      });
    } else {
      setSearchParams({});
    }
  };

  const handleSuggestionBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      updateSuggestions([]);
    }
  };

  return (
    <div className={styles.container} onBlur={handleSuggestionBlur}>
      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <div
          className={styles.searchBox}
          onClick={() => inputRef.current?.focus()}
        >
          {currentTokens.map((token, index) => (
            <SearchChip
              key={token.id}
              token={token}
              onRemove={removeTokenById}
              removalHint={
                showRemovalHint && index === currentTokens.length - 1
              }
            />
          ))}
          <input
            ref={inputRef}
            type="text"
            placeholder="Search items..."
            value={currentInput}
            onChange={handleCurrentInput}
            onKeyDown={(event) => {
              handleBackspaceRemoval(event);
              handleSuggestionNavigation(event);
            }}
          />
        </div>
        <button className={styles.button} type="submit">
          <Search />
        </button>
      </form>
      <ul
        className={`
          ${styles.suggestionsBox} 
          ${suggestions.length > 0 ? styles.visible : ""}
          `}
      >
        {suggestions.length > 0 &&
          suggestions.map((suggestion, index) => {
            const { field, value } = suggestion;
            const { name } = value;
            return (
              <li key={`${field}-${value.id}`}>
                <button
                  className={`
                    ${styles.suggestionBtn} 
                    ${index === activeSuggestionIndex ? styles.activeSuggestion : ""}
                  `}
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  <span className={styles.suggestionField}>{field}:</span>
                  {"hex_code" in value && (
                    <span
                      className={styles.colorSwatch}
                      style={{ "--color": value.hex_code }}
                      aria-hidden="true"
                    />
                  )}
                  <span className={styles.suggestionName}>{name}</span>
                </button>
              </li>
            );
          })}
      </ul>
    </div>
  );
}
