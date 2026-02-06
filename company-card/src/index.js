import { registerBlockType } from '@wordpress/blocks';
import {
  RichText,
  InspectorControls,
  BlockControls,
  AlignmentToolbar,
  useBlockProps
} from '@wordpress/block-editor';
import { PanelBody, TextControl } from '@wordpress/components';

registerBlockType('my/cta-block', {
  attributes: {
    heading: {
      type: 'string',
      default: 'Your Call To Action',
    },
    text: {
      type: 'string',
      default: 'Explain why the user should click the button.',
    },
    buttonText: {
      type: 'string',
      default: 'Click Me',
    },
    buttonUrl: {
      type: 'string',
      default: '#',
    },
    alignment: {
      type: 'string',
      default: 'center',
    },
  },

  edit({ attributes, setAttributes }) {
    const {
      heading,
      text,
      buttonText,
      buttonUrl,
      alignment,
    } = attributes;

  const blockProps = useBlockProps({
      style: { textAlign: alignment },
    });
    return (
      <>
      <BlockControls>
        <AlignmentToolbar
          value={alignment}
          onChange={(value) =>
            setAttributes({ alignment: value || 'center' })
          }
        />
      </BlockControls>

      <InspectorControls>
        <PanelBody title="Button Settings">
          <TextControl
            label="Button URL"
            value={buttonUrl}
            onChange={(value) =>
              setAttributes({ buttonUrl: value })
            }
          />
        </PanelBody>
      </InspectorControls>

      <div {...blockProps}>
        <RichText
          tagName="h2"
          value={heading}
          onChange={(value) =>
            setAttributes({ heading: value })
          }
        />

        <RichText
          tagName="p"
          value={text}
          onChange={(value) =>
            setAttributes({ text: value })
          }
        />

        <RichText
          tagName="a"
          value={buttonText}
          onChange={(value) =>
            setAttributes({ buttonText: value })
          }
          href={buttonUrl}
          className="cta-button"
        />
      </div>
    </>
    );
  },

  save({ attributes }) {
  const { heading, text, buttonText, buttonUrl, alignment } = attributes;

  const blockProps = useBlockProps.save({
    style: { textAlign: alignment },
  });

  return (
    <div {...blockProps}>
      <RichText.Content tagName="h2" value={heading} />
      <RichText.Content tagName="p" value={text} />
      <a href={buttonUrl} className="cta-button">
        {buttonText}
      </a>
    </div>
  );
}
});
