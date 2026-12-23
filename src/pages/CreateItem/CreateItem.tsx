import PageLayout from "../../layouts/PageLayout/PageLayout";
import { useLoaderData, useNavigate } from "react-router-dom";
import ItemForm from "../../features/inventory/components/ItemForm/ItemForm";
import { useState } from "react";
import ActionBtn from "../../components/ActionBtn/ActionBtn";
import { ACTION_BTN_VARIANT } from "../../components/ActionBtn/constants";
import { Save } from "lucide-react";
import { createEmptyItem } from "../../features/inventory/inventoryUtils";
import EditControls from "../../features/inventory/components/EditControls/EditControls";
import { insertItem } from "../../features/inventory/inventoryService";
import StatusMessage from "../../components/StatusMessage/StatusMessage";
import type { ItemPayload } from "../../features/inventory/validation/itemSchema";
import type { createItemLoader } from "./CreateItem.loader";
import { getErrorMessage } from "../../utils/utils";
import type { StatusMessageData } from "../../components/StatusMessage/constants";

type SubmitError = StatusMessageData & {
  message: string;
};

export default function CreateItem() {
  const navigate = useNavigate();
  const { masterData } = useLoaderData<typeof createItemLoader>();

  const [draftItem, setDraftItem] = useState(() => createEmptyItem(masterData));
  const [submitError, setSubmitError] = useState<SubmitError | null>(null);

  const handleInsertItem = async (validatedData: ItemPayload) => {
    setSubmitError(null);

    try {
      const insertedId = await insertItem(validatedData);

      navigate(`/inventory/${insertedId}`, {
        state: {
          message: {
            type: "success",
            text: `Item created successfully.`,
          } satisfies StatusMessageData,
        },
      });
    } catch (error) {
      console.error(error);

      setSubmitError({
        type: "error",
        text: "Unable to create item. Please try again",
        message: getErrorMessage(error),
      });
    }
  };
  return (
    <PageLayout title="Add new item">
      <EditControls>
        <ActionBtn
          type="submit"
          form="add-item-form"
          variant={ACTION_BTN_VARIANT.PRIMARY}
        >
          <Save />
          Save item
        </ActionBtn>
      </EditControls>
      {submitError && (
        <StatusMessage variant={submitError.type}>
          {submitError.text} - Message: {submitError.message}
        </StatusMessage>
      )}
      <ItemForm
        onSave={handleInsertItem}
        formId="add-item-form"
        masterData={masterData}
        item={draftItem}
        setItem={setDraftItem}
      />
      {/* {The EditControls must be refactored to receive its buttons as children and serve only for styling} */}
      <EditControls mobile>
        <ActionBtn
          type="submit"
          form="add-item-form"
          variant={ACTION_BTN_VARIANT.PRIMARY}
        >
          <Save />
          Save item
        </ActionBtn>
      </EditControls>
      {submitError && (
        <StatusMessage variant={submitError.type} mobile>
          {submitError.text} - Message: {submitError.message}
        </StatusMessage>
      )}
    </PageLayout>
  );
}
